import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale } from "@/i18n/config";

export function proxy(request: NextRequest) {
  const firstSegment = request.nextUrl.pathname.split("/")[1];
  if (hasLocale(firstSegment)) return;

  request.nextUrl.pathname = `/${defaultLocale}${request.nextUrl.pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // excluye internos de Next, la API y archivos con extensión (imágenes, PDFs)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
