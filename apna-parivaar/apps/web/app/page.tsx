"use client";
import { ArrowRight, ShieldCheck, Users2, Workflow } from "lucide-react";

export default function HomePage() {
  return (
    <main>
      <section className="py-16">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">
              A Digital Family Management System
            </h2>
            <p className="mt-4 text-gray-600">
              Smart relationship mapping, role-based access, and beautiful family tree visualization.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#demo" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-white shadow hover:bg-brand-700">
                Live Demo <ArrowRight size={16} />
              </a>
              <a href="#learn" className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-gray-700 hover:bg-gray-50">
                Learn More
              </a>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="aspect-[16/9] w-full rounded-lg bg-gradient-to-br from-brand-100 to-brand-300" />
            <p className="mt-3 text-sm text-gray-500">Interactive family tree preview</p>
          </div>
        </div>
      </section>

      <section id="features" className="py-12">
        <h3 className="text-2xl font-semibold">Core Features</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Feature icon={<ShieldCheck className="text-brand-600" />} title="Authentication">
            Email login, JWT sessions, optional Google OAuth.
          </Feature>
          <Feature icon={<Users2 className="text-brand-600" />} title="RBAC">
            Super Admin, Family Admin, Sub Admin, Member with scoped access.
          </Feature>
          <Feature icon={<Workflow className="text-brand-600" />} title="Smart Mapping">
            Parents, siblings, cousins, grandparents, and more.
          </Feature>
          <Feature icon={<ArrowRight className="text-brand-600" />} title="Payments">
            Razorpay sandbox demo, records visible to Super Admin.
          </Feature>
        </div>
      </section>

      <section id="roles" className="py-12">
        <h3 className="text-2xl font-semibold">Role-Based Experience</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-4">
          <RoleCard role="Super Admin" desc="Manage families, admins, and subscriptions." />
          <RoleCard role="Family Admin" desc="Manage members, relationships, and tree." />
          <RoleCard role="Sub Admin" desc="CRUD for members and relationships only." />
          <RoleCard role="Member" desc="View profile and family tree within own family." />
        </div>
      </section>
    </main>
  );
}

function Feature({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        {icon}
        <h4 className="font-medium">{title}</h4>
      </div>
      <p className="mt-2 text-sm text-gray-600">{children}</p>
    </div>
  );
}

function RoleCard({ role, desc }: { role: string; desc: string }) {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <h4 className="text-lg font-semibold">{role}</h4>
      <p className="mt-2 text-sm text-gray-600">{desc}</p>
      <a href="#demo" className="mt-4 inline-block text-sm text-brand-600 hover:underline">Explore</a>
    </div>
  );
}
