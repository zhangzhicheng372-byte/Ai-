import Replicate from "replicate";

export const runtime = "nodejs";
export const maxDuration = 120;

type ReplicateCategory = "upper_body" | "lower_body" | "dresses";

const supportedCategories = new Set(["upper_body", "lower_body", "dresses"]);

function getFile(formData: FormData, name: string) {
  const file = formData.get(name);

  if (!(file instanceof File) || file.size === 0) {
    throw new Error(`${name} is required`);
  }

  return file;
}

async function fileToDataUri(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const mimeType = file.type || "image/png";

  return `data:${mimeType};base64,${buffer.toString("base64")}`;
}

function normalizeOutput(output: unknown) {
  if (typeof output === "string") {
    return output;
  }

  if (Array.isArray(output) && typeof output[0] === "string") {
    return output[0];
  }

  throw new Error("Replicate did not return a result URL.");
}

function toErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unknown try-on error.";
}

export async function POST(request: Request) {
  if (!process.env.REPLICATE_API_TOKEN) {
    return Response.json(
      {
        error:
          "Missing REPLICATE_API_TOKEN. Please add it to /Users/alwyn/Downloads/chuandajing-mvp/.env.local and restart the dev server."
      },
      { status: 500 }
    );
  }

  try {
    const formData = await request.formData();
    const category = String(formData.get("category") ?? "upper_body");

    if (!supportedCategories.has(category)) {
      return Response.json(
        {
          error:
            "Replicate IDM-VTON currently supports upper_body, lower_body, and dresses. Please choose one of those categories."
        },
        { status: 400 }
      );
    }

    const userPhoto = getFile(formData, "user_photo");
    const productPhoto = getFile(formData, "product_photo");
    const garmentDescription = String(formData.get("garment_des") || formData.get("note") || "clothing");
    const startTime = Date.now();
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN
    });

    const output = await replicate.run("cuuupid/idm-vton", {
      input: {
        crop: true,
        seed: 42,
        steps: 30,
        category: category as ReplicateCategory,
        force_dc: category === "dresses",
        garm_img: await fileToDataUri(productPhoto),
        human_img: await fileToDataUri(userPhoto),
        garment_des: garmentDescription
      }
    });

    return Response.json({
      status: "succeeded",
      provider: "replicate",
      model: "cuuupid/idm-vton",
      resultUrl: normalizeOutput(output),
      latencyMs: Date.now() - startTime
    });
  } catch (error) {
    return Response.json(
      {
        status: "failed",
        provider: "replicate",
        error: toErrorMessage(error)
      },
      { status: 500 }
    );
  }
}
