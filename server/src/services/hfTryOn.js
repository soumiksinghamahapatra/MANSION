// Virtual try-on through the free Hugging Face Space "yisol/IDM-VTON".
// Needs: npm i @gradio/client   and an (optional but recommended) HF_TOKEN.
// The Space runs on shared free GPU (ZeroGPU), so it can queue or be busy.
let clientPromise = null;

async function getClient() {
  if (!clientPromise) {
    clientPromise = import('@gradio/client').then(({ Client }) =>
      Client.connect('yisol/IDM-VTON', process.env.HF_TOKEN ? { hf_token: process.env.HF_TOKEN } : {})
    ).catch((e) => { clientPromise = null; throw e; });
  }
  return clientPromise;
}

async function generateTryOn({ personFile, clothingFile, description = '' }) {
  const client = await getClient();
  const person = new Blob([personFile.buffer], { type: personFile.mimetype });
  const garment = new Blob([clothingFile.buffer], { type: clothingFile.mimetype });

  const result = await client.predict('/tryon', {
    dict: { background: person, layers: [], composite: null },
    garm_img: garment,
    garment_des: description,
    is_checked: true,        // auto-mask the person
    is_checked_crop: false,
    denoise_steps: 30,
    seed: 42,
  });

  const out = result?.data?.[0];
  const url = out?.url || out?.path;
  if (!url) throw new Error('The try-on Space returned no image.');

  const headers = process.env.HF_TOKEN ? { Authorization: `Bearer ${process.env.HF_TOKEN}` } : {};
  const resp = await fetch(url, { headers });
  if (!resp.ok) throw new Error(`Could not download the generated image (${resp.status}).`);
  const buf = Buffer.from(await resp.arrayBuffer());
  return `data:image/png;base64,${buf.toString('base64')}`;
}

module.exports = { generateTryOn };
