import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

function requestScheme(request: NextRequest) {
  const cfVisitor = request.headers.get("cf-visitor");
  if (cfVisitor) {
    try {
      const parsed: unknown = JSON.parse(cfVisitor);
      if (parsed && typeof parsed === "object" && "scheme" in parsed) {
        const scheme = (parsed as { scheme?: unknown }).scheme;
        if (scheme === "http" || scheme === "https") return scheme;
      }
    } catch {
      // Fall back to the forwarded protocol or request URL.
    }
  }

  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  if (forwardedProto === "http" || forwardedProto === "https") return forwardedProto;
  return request.nextUrl.protocol.replace(/:$/, "").toLowerCase();
}

export async function proxy(request: NextRequest) {
  if (requestScheme(request) === "http") {
    const secureUrl = request.nextUrl.clone();
    secureUrl.protocol = "https:";
    secureUrl.port = "";
    return NextResponse.redirect(secureUrl, 308);
  }

  const pathname = request.nextUrl.pathname;
  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  if (!isAdminPath) return NextResponse.next();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const loginPath = "/admin/login";

  if (!url || !key) {
    if (pathname === loginPath) return NextResponse.next();
    return NextResponse.redirect(new URL(loginPath, request.url));
  }

  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const { data, error } = await supabase.auth.getClaims();
  const claims = data?.claims;
  const isLogin = pathname === loginPath;
  const isSecurity = pathname === "/admin/security";

  function redirect(path: string) {
    const destination = NextResponse.redirect(new URL(path, request.url));
    for (const cookie of response.cookies.getAll()) {
      destination.cookies.set(cookie);
    }
    for (const header of ["cache-control", "expires", "pragma"]) {
      const value = response.headers.get(header);
      if (value) destination.headers.set(header, value);
    }
    return destination;
  }

  if (error || !claims?.sub) {
    if (isLogin) return response;
    return redirect(loginPath);
  }

  const { data: staffRole, error: roleError } = await supabase
    .from("staff_roles")
    .select("active")
    .eq("user_id", claims.sub)
    .maybeSingle();

  if (roleError || staffRole?.active !== true) {
    await supabase.auth.signOut();
    if (isLogin) return response;
    return redirect(loginPath);
  }

  if (isLogin) return redirect("/admin");

  if (!isSecurity) {
    let mfaVerified = false;
    try {
      const [{ data: assurance }, { data: factors }] = await Promise.all([
        supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
        supabase.auth.mfa.listFactors(),
      ]);
      const hasVerifiedTotp = (factors?.totp || []).some((factor) => factor.status === "verified");
      mfaVerified = hasVerifiedTotp && assurance?.currentLevel === "aal2";
    } catch {
      mfaVerified = false;
    }
    if (!mfaVerified) return redirect("/admin/security");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
