import { redirect } from "next/navigation";
import { checkRole } from "@/utils/roles";
import { SearchUsers } from "./SearchUsers";
import { clerkClient } from "@clerk/nextjs/server";
import { removeRole, setRole } from "./_actions";
import { ResponseTable } from "@/components/admin/ResponseTable";
import { ExportButton } from "@/components/admin/ExportButton";
import { QuestionForm } from "@/components/admin/QuestionForm";
import { getResponses } from "@/lib/supabase/queries";
import type { DbResponse } from "@/lib/types/db";
import { Analysis } from "@/components/admin/Analysis";

export default async function AdminDashboard(params: {
  searchParams: Promise<{ search?: string }>;
}) {
  if (!checkRole("admin")) {
    redirect("/");
  }

  const query = (await params.searchParams).search;

  const client = await clerkClient();

  const users = query ? (await client.users.getUserList({ query })).data : [];
  
  // Fetch survey responses
  let responses: DbResponse[] = [];
  let errorMessage = "";
  
  try {
    responses = await getResponses();
  } catch (error) {
    console.error("Failed to fetch responses:", error);
    errorMessage = error instanceof Error ? error.message : "Unknown error";
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p className="text-gray-400">
            Manage user roles, view survey responses, and export data.
          </p>
        </div>

        {/* Survey Responses Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Survey Responses</h2>
            <span className="text-sm text-gray-400">({responses.length} total)</span>
          </div>
          
          {errorMessage && (
            <div className="bg-red-900 border border-red-700 rounded-lg p-4">
              <p className="text-red-200">Error loading responses: {errorMessage}</p>
            </div>
          )}
          
          <ExportButton />
          
          <ResponseTable responses={responses} />
        </div>

        {/* Statistical Analysis Section */}
        <Analysis responses={responses} />

        {/* Question Management Section */}
        {/* <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Question Management</h2>
          <QuestionForm />
        </div> */}

        {/* User Role Management Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">User Role Management</h2>
          
          <SearchUsers />

          {users.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {users.map((user) => {
                const role = user.publicMetadata.role as string;
                return (
                  <div key={user.id} className="bg-gray-800 rounded-lg shadow-xl p-6 hover:shadow-2xl hover:bg-gray-750 transition-all border border-gray-700">
                    <div className="mb-4">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {user.firstName} {user.lastName}
                      </h3>
                      <p className="text-sm text-gray-400 break-all">
                        {
                          user.emailAddresses.find(
                            (email) => email.id === user.primaryEmailAddressId,
                          )?.emailAddress
                        }
                      </p>
                    </div>

                    <div className="mb-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        role === 'admin' ? 'bg-purple-900 text-purple-200 border border-purple-700' :
                        role === 'moderator' ? 'bg-blue-900 text-blue-200 border border-blue-700' :
                        'bg-gray-700 text-gray-300 border border-gray-600'
                      }`}>
                        {role || 'No Role'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <form action={setRole}>
                        <input type="hidden" value={user.id} name="id" />
                        <input type="hidden" value="admin" name="role" />
                        <button type="submit" className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-2 px-4 rounded-md transition-colors text-sm shadow-lg">
                          Make Admin
                        </button>
                      </form>

                      <form action={setRole}>
                        <input type="hidden" value={user.id} name="id" />
                        <input type="hidden" value="moderator" name="role" />
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-md transition-colors text-sm shadow-lg">
                          Make Moderator
                        </button>
                      </form>

                      <form action={removeRole}>
                        <input type="hidden" value={user.id} name="id" />
                        <button type="submit" className="w-full bg-red-600 hover:bg-red-500 text-white font-medium py-2 px-4 rounded-md transition-colors text-sm shadow-lg">
                          Remove Role
                        </button>
                      </form>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : query ? (
            <div className="bg-gray-800 rounded-lg shadow-xl p-8 text-center border border-gray-700">
              <p className="text-gray-400">No users found matching your search.</p>
            </div>
          ) : (
            <div className="bg-gray-800 rounded-lg shadow-xl p-8 text-center border border-gray-700">
              <p className="text-gray-400">Search for users to manage their roles.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
