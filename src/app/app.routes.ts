import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard, adminLoginGuard } from './core/guards/admin.guard';
import { downloadGuard } from './features/download/download.guard';

export const routes: Routes = [
  // Rutas del admin
  {
    path: 'admin',
    children: [
      // Login del admin (sin layout)
      {
        path: 'login',
        loadComponent: () =>
          import('./features/admin/login/admin-login.component').then(
            (m) => m.AdminLoginComponent
          ),
        canActivate: [adminLoginGuard],
      },
      // Rutas protegidas con layout de admin
      {
        path: '',
        loadComponent: () =>
          import('./layouts/components/admin-layout/admin-layout.component').then(
            (m) => m.AdminLayoutComponent
          ),
        canActivate: [adminGuard],
        children: [
          // Dashboard
          {
            path: '',
            loadComponent: () =>
              import('./features/admin/dashboard/admin-dashboard.component').then(
                (m) => m.AdminDashboardComponent
              ),
          },
          // Administradores
          {
            path: 'administrators',
            loadComponent: () =>
              import('./features/admin/administrators/admin-list/admin-list.component').then(
                (m) => m.AdminListComponent
              ),
          },
          {
            path: 'administrators/create',
            loadComponent: () =>
              import('./features/admin/administrators/admin-form/admin-form.component').then(
                (m) => m.AdminFormComponent
              ),
          },
          {
            path: 'administrators/edit/:id',
            loadComponent: () =>
              import('./features/admin/administrators/admin-form/admin-form.component').then(
                (m) => m.AdminFormComponent
              ),
          },
          // Usuarios
          {
            path: 'users',
            loadComponent: () =>
              import('./features/admin/users/user-list/user-list.component').then(
                (m) => m.UserListComponent
              ),
          },
          {
            path: 'users/:id',
            loadComponent: () =>
              import('./features/admin/users/user-detail/user-detail.component').then(
                (m) => m.UserDetailComponent
              ),
          },
          // Productos
          {
            path: 'products',
            loadComponent: () =>
              import('./features/admin/products/product-list/product-list.component').then(
                (m) => m.ProductListComponent
              ),
          },
          {
            path: 'products/create',
            loadComponent: () =>
              import('./features/admin/products/product-form/product-form.component').then(
                (m) => m.ProductFormComponent
              ),
          },
          {
            path: 'products/edit/:id',
            loadComponent: () =>
              import('./features/admin/products/product-form/product-form.component').then(
                (m) => m.ProductFormComponent
              ),
          },
          // Líneas
          {
            path: 'lines',
            loadComponent: () =>
              import('./features/admin/lines/line-list/line-list.component').then(
                (m) => m.LineListComponent
              ),
          },
          {
            path: 'lines/create',
            loadComponent: () =>
              import('./features/admin/lines/line-form/line-form.component').then(
                (m) => m.LineFormComponent
              ),
          },
          {
            path: 'lines/edit/:id',
            loadComponent: () =>
              import('./features/admin/lines/line-form/line-form.component').then(
                (m) => m.LineFormComponent
              ),
          },
          // Categorías
          {
            path: 'categories',
            loadComponent: () =>
              import('./features/admin/categories/category-list/category-list.component').then(
                (m) => m.CategoryListComponent
              ),
          },
          {
            path: 'categories/create',
            loadComponent: () =>
              import('./features/admin/categories/category-form/category-form.component').then(
                (m) => m.CategoryFormComponent
              ),
          },
          {
            path: 'categories/edit/:id',
            loadComponent: () =>
              import('./features/admin/categories/category-form/category-form.component').then(
                (m) => m.CategoryFormComponent
              ),
          },
          // Marcas
          {
            path: 'brands',
            loadComponent: () =>
              import('./features/admin/brands/brand-list/brand-list.component').then(
                (m) => m.BrandListComponent
              ),
          },
          {
            path: 'brands/create',
            loadComponent: () =>
              import('./features/admin/brands/brand-form/brand-form.component').then(
                (m) => m.BrandFormComponent
              ),
          },
          {
            path: 'brands/edit/:id',
            loadComponent: () =>
              import('./features/admin/brands/brand-form/brand-form.component').then(
                (m) => m.BrandFormComponent
              ),
          },
          // Agencias de Envío
          {
            path: 'shipping-agencies',
            loadComponent: () =>
              import('./features/admin/shipping-agencies/shipping-agency-list/shipping-agency-list.component').then(
                (m) => m.ShippingAgencyListComponent
              ),
          },
          {
            path: 'shipping-agencies/create',
            loadComponent: () =>
              import('./features/admin/shipping-agencies/shipping-agency-form/shipping-agency-form.component').then(
                (m) => m.ShippingAgencyFormComponent
              ),
          },
          {
            path: 'shipping-agencies/edit/:id',
            loadComponent: () =>
              import('./features/admin/shipping-agencies/shipping-agency-form/shipping-agency-form.component').then(
                (m) => m.ShippingAgencyFormComponent
              ),
          },
          // Zonas
          {
            path: 'zones',
            loadComponent: () =>
              import('./features/admin/zones/zone-list/zone-list.component').then(
                (m) => m.ZoneListComponent
              ),
          },
          {
            path: 'zones/create',
            loadComponent: () =>
              import('./features/admin/zones/zone-form/zone-form.component').then(
                (m) => m.ZoneFormComponent
              ),
          },
          {
            path: 'zones/edit/:id',
            loadComponent: () =>
              import('./features/admin/zones/zone-form/zone-form.component').then(
                (m) => m.ZoneFormComponent
              ),
          },
          // Sucursales
          {
            path: 'branches',
            loadComponent: () =>
              import('./features/admin/branches/branch-list/branch-list.component').then(
                (m) => m.BranchListComponent
              ),
          },
          {
            path: 'branches/create',
            loadComponent: () =>
              import('./features/admin/branches/branch-form/branch-form.component').then(
                (m) => m.BranchFormComponent
              ),
          },
          {
            path: 'branches/edit/:id',
            loadComponent: () =>
              import('./features/admin/branches/branch-form/branch-form.component').then(
                (m) => m.BranchFormComponent
              ),
          },
          // Mecanicos
          {
            path: 'mechanics',
            loadComponent: () =>
              import('./features/admin/mechanics/mechanic-list/mechanic-list.component').then(
                (m) => m.MechanicListComponent
              ),
          },
          {
            path: 'mechanics/create',
            loadComponent: () =>
              import('./features/admin/mechanics/mechanic-form/mechanic-form.component').then(
                (m) => m.MechanicFormComponent
              ),
          },
          {
            path: 'mechanics/edit/:id',
            loadComponent: () =>
              import('./features/admin/mechanics/mechanic-form/mechanic-form.component').then(
                (m) => m.MechanicFormComponent
              ),
          },
          {
            path: 'mechanics/detail/:id',
            loadComponent: () =>
              import('./features/admin/mechanics/mechanic-detail/mechanic-detail.component').then(
                (m) => m.MechanicDetailComponent
              ),
          },
          {
            path: 'mechanics/:id/calendar',
            loadComponent: () =>
              import('./features/admin/mechanics/mechanic-calendar/mechanic-calendar.component').then(
                (m) => m.MechanicCalendarComponent
              ),
          },
          // Ordenes (admin)
          {
            path: 'orders',
            loadComponent: () =>
              import('./features/admin/orders/order-list/admin-order-list.component').then(
                (m) => m.AdminOrderListComponent
              ),
          },
          {
            path: 'orders/:id',
            loadComponent: () =>
              import('./features/admin/orders/order-detail/admin-order-detail.component').then(
                (m) => m.AdminOrderDetailComponent
              ),
          },
          // Métodos de Pago (configuración)
          {
            path: 'payment-methods',
            redirectTo: 'settings',
            pathMatch: 'full',
          },
          {
            path: 'payment-methods/create',
            loadComponent: () =>
              import('./features/admin/payment-methods/payment-method-form/payment-method-form.component').then(
                (m) => m.PaymentMethodFormComponent
              ),
          },
          {
            path: 'payment-methods/edit/:id',
            loadComponent: () =>
              import('./features/admin/payment-methods/payment-method-form/payment-method-form.component').then(
                (m) => m.PaymentMethodFormComponent
              ),
          },
          // Valoraciones (admin)
          {
            path: 'reviews',
            loadComponent: () =>
              import('./features/admin/reviews/review-list/review-list.component').then(
                (m) => m.AdminReviewListComponent
              ),
          },
          // Configuraciones
          {
            path: 'settings',
            loadComponent: () =>
              import('./features/admin/settings/settings.component').then(
                (m) => m.SettingsComponent
              ),
          },
        ],
      },
    ],
  },
  // Landing Page / Home principal (TuBus Express)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/pages/tu-bus-servicio/tu-bus-servicio.component').then(
        (m) => m.TuBusServicioComponent
      ),
    pathMatch: 'full',
  },
  // Rutas de la tienda (con MainLayout)
  {
    path: '',
    loadComponent: () =>
      import('./layouts/components/main-layout/main-layout.component').then(
        (m) => m.MainLayoutComponent
      ),
    children: [
      {
        path: 'catalogo',
        loadComponent: () =>
          import('./features/catalog/catalog.component').then((m) => m.CatalogComponent),
      },
      // Legacy `/carrito` URL — the cart is now an overlay. Landing on this
      // path redirects to the catalog and pops the cart overlay automatically,
      // so external links and bookmarks keep working.
      {
        path: 'carrito',
        loadComponent: () =>
          import('./features/cart/cart-redirect/cart-redirect.component').then(
            (m) => m.CartRedirectComponent,
          ),
      },
      {
        path: 'checkout/despacho',
        loadComponent: () =>
          import('./features/checkout/checkout-dispatch/checkout-dispatch.component').then(
            (m) => m.CheckoutDispatchComponent
          ),
      },
      {
        path: 'checkout/agencia',
        loadComponent: () =>
          import('./features/checkout/checkout-shipping-agency/checkout-shipping-agency.component').then(
            (m) => m.CheckoutShippingAgencyComponent
          ),
      },
      {
        path: 'checkout/envio',
        loadComponent: () =>
          import('./features/checkout/checkout-shipping-form/checkout-shipping-form.component').then(
            (m) => m.CheckoutShippingFormComponent
          ),
      },
      {
        path: 'checkout/delivery',
        loadComponent: () =>
          import('./features/checkout/checkout-local-delivery-form/checkout-local-delivery-form.component').then(
            (m) => m.CheckoutLocalDeliveryFormComponent
          ),
      },
      {
        path: 'checkout/vendedor',
        loadComponent: () =>
          import('./features/checkout/checkout-seller-agreement-form/checkout-seller-agreement-form.component').then(
            (m) => m.CheckoutSellerAgreementFormComponent
          ),
      },
      {
        path: 'checkout/cambio-aceite',
        loadComponent: () =>
          import('./features/checkout/checkout-oil-change-form/checkout-oil-change-form.component').then(
            (m) => m.CheckoutOilChangeFormComponent
          ),
      },
      {
        path: 'checkout/cambio-aceite-tienda',
        loadComponent: () =>
          import('./features/checkout/checkout-in-store-oil-change-form/checkout-in-store-oil-change-form.component').then(
            (m) => m.CheckoutInStoreOilChangeFormComponent
          ),
      },
      {
        path: 'checkout/resumen',
        loadComponent: () =>
          import('./features/checkout/checkout-summary/checkout-summary.component').then(
            (m) => m.CheckoutSummaryComponent
          ),
      },
      {
        path: 'checkout/confirmacion/:orderId',
        loadComponent: () =>
          import('./features/checkout/checkout-confirmation/checkout-confirmation.component').then(
            (m) => m.CheckoutConfirmationComponent
          ),
        canActivate: [authGuard],
      },
      // Product detail is now handled by ProductDetailPageComponent (overlay, no route)
      {
        path: 'perfil',
        loadComponent: () =>
          import('./features/profile/profile.component').then((m) => m.ProfileComponent),
        canActivate: [authGuard],
      },
      {
        path: 'perfil/pedidos/:id/servicio',
        loadComponent: () =>
          import('./features/orders/service-tracking/service-tracking.component').then(
            (m) => m.ServiceTrackingComponent
          ),
        canActivate: [authGuard],
      },
      {
        path: 'perfil/pedidos/:id',
        loadComponent: () =>
          import('./features/orders/order-detail/order-detail.component').then(
            (m) => m.OrderDetailComponent
          ),
        canActivate: [authGuard],
      },
      // Páginas legales — públicas, accesibles sin sesión.
      {
        path: 'legal/terminos',
        loadComponent: () =>
          import('./features/legal/pages/terms-and-conditions/terms-and-conditions.component').then(
            (m) => m.TermsAndConditionsComponent
          ),
        title: 'Términos y Condiciones · TuBus Express',
      },
      {
        path: 'legal/privacidad',
        loadComponent: () =>
          import('./features/legal/pages/privacy-policy/privacy-policy.component').then(
            (m) => m.PrivacyPolicyComponent
          ),
        title: 'Política de Privacidad · TuBus Express',
      },
      {
        path: 'legal/cookies',
        loadComponent: () =>
          import('./features/legal/pages/cookies-policy/cookies-policy.component').then(
            (m) => m.CookiesPolicyComponent
          ),
        title: 'Política de Cookies · TuBus Express',
      },
      {
        path: 'legal/eliminar-cuenta',
        loadComponent: () =>
          import('./features/legal/pages/account-deletion/account-deletion.component').then(
            (m) => m.AccountDeletionComponent
          ),
        title: 'Eliminar tu cuenta · TuBus Express',
      },
    ],
  },
  // Pagina publica de progreso del mecanico (sin layout, sin auth)
  {
    path: 'mechanic/progress/:token',
    loadComponent: () =>
      import('./features/mechanic-progress/mechanic-progress.component').then(
        (m) => m.MechanicProgressComponent
      ),
  },
  // Callback de OAuth
  {
    path: 'auth/callback',
    loadComponent: () =>
      import('./features/auth-callback/auth-callback.component').then(
        (m) => m.AuthCallbackComponent
      ),
  },
  // Restablecer contraseña (link enviado por correo)
  {
    path: 'reset-password',
    loadComponent: () =>
      import('./features/reset-password/reset-password.component').then(
        (m) => m.ResetPasswordComponent
      ),
  },
  // Verificación de correo (link enviado por correo)
  {
    path: 'verify-email',
    loadComponent: () =>
      import('./features/verify-email/verify-email.component').then(
        (m) => m.VerifyEmailComponent
      ),
  },
  // Verificación del link de vinculación de cuenta Google ↔ contraseña (Caso 3)
  {
    path: 'verify-account-link',
    loadComponent: () =>
      import('./features/verify-account-link/verify-account-link.component').then(
        (m) => m.VerifyAccountLinkComponent
      ),
  },
  // Enlace de los QR: lleva cada teléfono a su tienda (Google Play o App Store).
  // Está impreso en material físico: esta ruta no se renombra ni se elimina.
  {
    path: 'download',
    loadComponent: () =>
      import('./features/download/download.component').then((m) => m.DownloadComponent),
    canActivate: [downloadGuard],
    title: 'Descarga la app · TuBus Express',
  },
  {
    path: '**',
    redirectTo: '',
  },
];