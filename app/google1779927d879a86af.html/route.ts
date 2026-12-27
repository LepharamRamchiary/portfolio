
export async function GET() {
  return new Response(
    "google-site-verification: google1779927d879a86af.html",
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    }
  );
}
