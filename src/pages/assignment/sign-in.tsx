import { useState, FormEvent } from "react";
import { useRouter } from "next/router";
import { assignAuthorization } from "src/services/apiCalls/assignment";

export default function Index(): JSX.Element {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Expecting your API to return { token, tenantId, isTenantAdmin }
      const { token, tenantId, isTenantAdmin } = await assignAuthorization(
        email,
        password
      );

      sessionStorage.setItem("email", email);
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("tenant_id", tenantId.toString());
      sessionStorage.setItem("is_tenant_admin", isTenantAdmin.toString());

      if (isTenantAdmin) {
        router.push("/assignment/testing");
      } else {
        router.push("/assignment/learner/overview");
      }
    } catch (err: any) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-[500px] p-6 bg-white shadow-md rounded-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Sign In Page</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label
              htmlFor="signin-email"
              className="block text-sm font-medium mb-1"
            >
              Email:
            </label>
            <input
              id="signin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-cy="email-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            {/* eslint-disable-next-line jsx-a11y/label-has-associated-control */}
            <label
              htmlFor="signin-password"
              className="block text-sm font-medium mb-1"
            >
              Password:
            </label>
            <input
              id="signin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-cy="password-input"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            data-cy="sign-in-button"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
