import AuthCard from "@/components/layout/AuthCard";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="bg-main min-h-dvh flex justify-center items-center">
      <section className="max-w-360 mx-auto px-5 w-full">
        <AuthCard>{children}</AuthCard>
      </section>
    </main>
  );
};

export default layout;
