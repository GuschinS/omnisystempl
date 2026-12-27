// src/components/ContactForm.jsx
export default function ContactForm() {
  return (
    <section id="contact" className="py-20 bg-primary text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Napisz do nas</h2>
        <form
          action="https://formspree.io/f/xgvkjdjr"
          method="POST"
          acceptCharset="UTF-8"
          className="max-w-lg mx-auto space-y-4"
        >
          <input
            type="text"
            name="_gotcha"
            tabIndex="-1"
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />
          <input
            type="text"
            name="name"
            aria-label="Imię"
            placeholder="Imię"
            required
            maxLength="120"
            autoComplete="name"
            className="w-full p-3 rounded text-black"
          />
          <input
            type="email"
            name="email"
            aria-label="E-mail"
            placeholder="E-mail"
            required
            maxLength="160"
            autoComplete="email"
            className="w-full p-3 rounded text-black"
          />
          <textarea
            name="message"
            aria-label="Wiadomość"
            placeholder="Wiadomość"
            required
            maxLength="3000"
            className="w-full p-3 rounded text-black"
          ></textarea>
          <p className="text-sm">
            Administratorem danych jest OMNI System Sergei Gushchin. Użyjemy Twoich danych,
            aby odpowiedzieć na wiadomość. Formularz obsługuje Formspree.
            Więcej informacji znajdziesz w <a className="underline" href="/polityka-prywatnosci/">polityce prywatności</a>.
          </p>
          <button type="submit" className="bg-accent hover:bg-primary px-6 py-3 rounded text-white">Wyślij</button>
        </form>
      </div>
    </section>
  );
}
