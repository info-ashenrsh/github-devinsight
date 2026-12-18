
const GITHUB_API = "https://api.github.com";

function isAllowedEndpoint(pathname) {
  const username = "[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?";
  const repository = "[a-zA-Z0-9._-]+";

  const patterns = [
    new RegExp(`^/users/${username}$`),
    new RegExp(`^/users/${username}/repos$`),
    new RegExp(`^/users/${username}/events/public$`),
    new RegExp(`^/repos/${username}/${repository}$`),
  ];

  return patterns.some((pattern) => pattern.test(pathname));
}

function validateQueryParameters(githubUrl) {
  const pathname = githubUrl.pathname;
  const params = githubUrl.searchParams;

  // User profile and repository details do not accept query parameters.
  if (
    /^\/users\/[^/]+$/.test(pathname) ||
    /^\/repos\/[^/]+\/[^/]+$/.test(pathname)
  ) {
    return params.size === 0;
  }

  // Repository listing: only sort=updated and per_page=100.
  if (/^\/users\/[^/]+\/repos$/.test(pathname)) {
    return (
      params.size === 2 &&
      params.getAll("sort").length === 1 &&
      params.getAll("per_page").length === 1 &&
      params.get("sort") === "updated" &&
      params.get("per_page") === "100"
    );
  }

  // Public events: allow per_page=10.
  if (/^\/users\/[^/]+\/events\/public$/.test(pathname)) {
    return (
      params.size === 1 &&
      params.getAll("per_page").length === 1 &&
      params.get("per_page") === "10"
    );
  }

  return false;
}

export default async (request) => {
  if (request.method !== "GET") {
    return Response.json(
      { message: "Method not allowed." },
      { status: 405 }
    );
  }

  const token = process.env.GITHUB_TOKEN;

  if (!token) {
    return Response.json(
      { message: "GitHub API token is not configured on the server." },
      { status: 500 }
    );
  }

  const requestUrl = new URL(request.url);
  const requestedPath = requestUrl.searchParams.get("path");

  if (!requestedPath) {
    return Response.json(
      { message: "Missing GitHub API path." },
      { status: 400 }
    );
  }

  let githubUrl;

  try {
    githubUrl = new URL(requestedPath, GITHUB_API);
  } catch {
    return Response.json(
      { message: "Invalid GitHub API path." },
      { status: 400 }
    );
  }

  if (
    githubUrl.origin !== GITHUB_API ||
    !isAllowedEndpoint(githubUrl.pathname)
  ) {
    return Response.json(
      { message: "This GitHub API endpoint is not allowed." },
      { status: 400 }
    );
  }

  if (!validateQueryParameters(githubUrl)) {
    return Response.json(
      { message: "Invalid query parameters for this endpoint." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(githubUrl.toString(), {
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "DevInsight",
      },
    });

    const responseText = await response.text();

    return new Response(responseText, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("Content-Type") || "application/json",
        "Cache-Control": "private, max-age=60",
        "X-RateLimit-Remaining":
          response.headers.get("X-RateLimit-Remaining") || "",
        "X-RateLimit-Reset":
          response.headers.get("X-RateLimit-Reset") || "",
      },
    });
  } catch {
    return Response.json(
      { message: "Unable to connect to the GitHub API." },
      { status: 502 }
    );
  }
};
