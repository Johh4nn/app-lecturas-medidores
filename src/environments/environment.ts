// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  supabase: {
    url: 'https://cfyxtjkezwsrewasvcns.supabase.co', // Ejemplo: https://xxxxx.supabase.co
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNmeXh0amtlendzcmV3YXN2Y25zIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTc4ODQsImV4cCI6MjA3ODk5Mzg4NH0.-ogdi3I-LV9HCgOMjRFz9JJhkjFQRap96YbgTfh7EdU' // Tu clave anon/public key
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
