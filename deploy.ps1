Write-Output "pk_test_dXByaWdodC1xdWFpbC01MC5jbGVyay5hY2NvdW50cy5kZXYk" | npx vercel env add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY production,preview,development
Write-Output "sk_test_LS1krACcfmAV8gNWC5JrZkPIpSVSycDIe8p7MUgniG" | npx vercel env add CLERK_SECRET_KEY production,preview,development
Write-Output "/sign-in" | npx vercel env add NEXT_PUBLIC_CLERK_SIGN_IN_URL production,preview,development
Write-Output "/sign-up" | npx vercel env add NEXT_PUBLIC_CLERK_SIGN_UP_URL production,preview,development
Write-Output "/dashboard" | npx vercel env add NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL production,preview,development
Write-Output "/dashboard" | npx vercel env add NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL production,preview,development
Write-Output "https://nxraauymuaslngoiprlt.supabase.co" | npx vercel env add NEXT_PUBLIC_SUPABASE_URL production,preview,development
Write-Output "sb_publishable__9U253XmSKjz-TscUXVk0w_6hdZ6zZI" | npx vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production,preview,development

npx vercel deploy --prod --yes
