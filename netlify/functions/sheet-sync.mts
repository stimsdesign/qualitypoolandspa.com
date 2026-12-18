export default async (req: Request): Promise<Response> => {
  // Only accept POST requests from Netlify Form Notifications
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const rawBody = await req.text();
    const gasUrl =
      "https://script.google.com/macros/s/AKfycbz_zdN6hkcB7waqkn5DZJIOD9jrAmutCZlfFbdG2hL8hHgRHnqCPMA7RwRz63Y3j1NU/exec?token=MySuperSecretNetlifyKey_928374";

    // fetch automatically follows Google's 302 redirect
    await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: rawBody,
      redirect: "follow",
    });

    // Return immediate 200 OK directly to Netlify's internal dispatcher
    return new Response("OK", { status: 200 });
  } catch (err) {
    console.error("Failed to forward submission to Google Apps Script:", err);
    return new Response("Internal Error", { status: 500 });
  }
};
