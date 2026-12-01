export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", {
      status: 405
    });
  }

  try {
    const { type, tentacle, answer } = await req.json();

    if (typeof answer !== "string") {
      return Response.json({ success: false });
    }

    let expected;

    if (type === "gate") {
      expected = process.env.PASSWORD_GATE;
    } else {
      const passwords = {
        0: process.env.PASSWORD_1,
        2: process.env.PASSWORD_3,
        4: process.env.PASSWORD_5,
        6: process.env.PASSWORD_7,
        7: process.env.PASSWORD_8
      };

      expected = passwords[tentacle];
    }

    if (!expected) {
      return Response.json({ success: false });
    }

    const success =
      answer.trim().toUpperCase() ===
      expected.trim().toUpperCase();

    return Response.json({ success });

  } catch {
    return Response.json(
      { success: false },
      { status: 400 }
    );
  }
};
