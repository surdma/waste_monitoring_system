import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';


const intlMiddleware = createMiddleware(routing);


export default intlMiddleware;
 
export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: '/((?!api|trpc|data|_next|_vercel|.*\\..*).*)'
};

// export default function middleware(request: NextRequest) {
//   const { pathname } = request.nextUrl;
  
//   // Apply internationalization middleware first
//   const response = intlMiddleware(request);
  
//   // Check if the path is a dashboard route (protected)
//   const isDashboardRoute = pathname.includes('/dashboard');
  
//   // Get user authentication state from cookies or headers
//   const userStorage = request.cookies.get('user-storage');
//   let isAuthenticated = false;
  
//   if (userStorage) {
//     try {
//       const userData = JSON.parse(userStorage.value);
//       isAuthenticated = userData?.state?.user?.uid ? true : false;
//     } catch (error) {
//       console.error('Error parsing user storage:', error);
//     }
//   }
  
//   // Redirect unauthenticated users from dashboard to home
//   if (isDashboardRoute && !isAuthenticated) {
//     const locale = pathname.split('/')[1];
//     const homeUrl = new URL(`/${locale}`, request.url);
//     return NextResponse.redirect(homeUrl);
//   }
  
//   // Redirect authenticated users from home to dashboard
//   if (pathname === '/' || (pathname.match(/^\/[a-z]{2}$/) && isAuthenticated)) {
//     const locale = pathname.split('/')[1] || 'en';
//     const dashboardUrl = new URL(`/${locale}/dashboard`, request.url);
//     return NextResponse.redirect(dashboardUrl);
//   }
  
//   return response;
// }
 
