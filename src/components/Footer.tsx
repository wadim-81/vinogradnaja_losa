import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-purple-900 to-purple-800 text-white py-6 mt-12 text-center px-4">
      <div className="max-w-4xl mx-auto space-y-2 text-sm md:text-base leading-relaxed">
        <p>© 2025 <span className="font-semibold">Виноградная Лоза</span>. Все права защищены.</p>
        <p>
          Произведено, разлито и с любовью протестировано{" "}
          <span className="font-semibold">Danilchenko & Ebel</span>{" "}
          при «подстраховке» <span className="italic">Wagner</span>.
        </p>
      </div>
    </footer>
  );
}
