import clientPromise from "@/lib/mongodb";

export async function POST(request) {
  try {
    const body = await request.json();

    const client = await clientPromise;
    const db = client.db("bitlinks");
    const collection = db.collection("urls");

    // Check if short URL already exists
    const exists = await collection.findOne({ shorturl: body.shorturl });

    if (exists) {
      return Response.json(
        { success: false, message: "Short URL already exists!" },
        { status: 409 }
      );
    }

    await collection.insertOne({
      url: body.url,
      shorturl: body.shorturl,
      createdAt: new Date(),
    });

    return Response.json(
      { success: true, message: "URL Generated Successfully" },
      { status: 201 }
    );

  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
