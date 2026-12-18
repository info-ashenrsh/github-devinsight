
const API_URL = "/.netlify/functions/github";
const CACHE_DURATION = 60 * 1000;

const responseCache = new Map();
const pendingRequests = new Map();

async function githubRequest(endpoint) {
  const now = Date.now();

  const cached = responseCache.get(endpoint);

  if (cached && now - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  if (pendingRequests.has(endpoint)) {
    return pendingRequests.get(endpoint);
  }

  const requestPromise = (async () => {
    try {
      const response = await fetch(
        `${API_URL}?path=${encodeURIComponent(endpoint)}`
      );

      const data = await response.json();

      if (response.status === 404) {
        throw new Error(
          "GitHub user or repository not found. Check the username or repository name."
        );
      }

      if (response.status === 401) {
        throw new Error(
          "GitHub authentication failed. Check the server-side token."
        );
      }

      if (response.status === 403 || response.status === 429) {
        const reset = response.headers.get("X-RateLimit-Reset");

        let message =
          data.message || "GitHub API rate limit reached.";

        if (reset) {
          message += ` Try again after ${new Date(
            Number(reset) * 1000
          ).toLocaleTimeString()}.`;
        }

        throw new Error(message);
      }

      if (!response.ok) {
        throw new Error(
          data.message || `API request failed (${response.status}).`
        );
      }

      responseCache.set(endpoint, {
        data,
        timestamp: Date.now(),
      });

      return data;
    } catch (error) {
      if (error instanceof TypeError) {
        throw new Error(
          "Network error. Check your connection and try again."
        );
      }

      throw error;
    }
  })();

  pendingRequests.set(endpoint, requestPromise);

  try {
    return await requestPromise;
  } finally {
    pendingRequests.delete(endpoint);
  }
}

export function getUserProfile(username) {
  return githubRequest(
    `/users/${encodeURIComponent(username)}`
  );
}

export function getUserRepositories(username) {
  return githubRequest(
    `/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`
  );
}

export function getUserEvents(username) {
  return githubRequest(
    `/users/${encodeURIComponent(username)}/events/public?per_page=10`
  );
}

export function getRepositoryDetails(owner, repo) {
  return githubRequest(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`
  );
}

export function clearGitHubCache() {
  responseCache.clear();
}
