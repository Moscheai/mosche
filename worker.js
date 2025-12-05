
export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Use POST", {status:405});
    }

    const {prompt} = await request.json();

    const hfRes = await fetch(
      "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2-1",
      {
        method:"POST",
        headers:{
          "Authorization": `Bearer ${env.HF_TOKEN}`,
          "Content-Type":"application/json"
        },
        body: JSON.stringify({inputs: prompt})
      }
    );

    if(!hfRes.ok){
      return new Response("HF Error", {status:500});
    }

    const arrayBuffer = await hfRes.arrayBuffer();
    const b64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));

    return new Response(JSON.stringify({image:b64}), {
      headers: {"Content-Type":"application/json"}
    });
  }
}
