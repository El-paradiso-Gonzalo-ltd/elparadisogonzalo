export default {
  async fetch(request, env) {
    // Make a request through the VPC Service binding
    const response = await env.VPC_SERVICE.fetch("https://www.elparadisogonzalo.net");

    // Process the response from your private network
    const data = await response.json();

    return new Response(JSON.stringify(data), {
      headers: { "content-type": "application/json" },
    });
  },
};
