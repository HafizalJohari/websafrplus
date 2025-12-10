// Force static generation for static export
export const dynamic = 'force-static'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <h1 className="text-4xl font-bold text-foreground">404</h1>
      <p className="mt-4 text-lg text-muted-foreground">Page Not Found</p>
    </div>
  )
}



