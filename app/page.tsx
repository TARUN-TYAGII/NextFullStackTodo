import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AddingTodo from "@/components/AddingTodo"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-gray-50">
      <Header />
      <main className="relative">
        <AddingTodo />
      </main>
      <Footer />
    </div>
  );
}
