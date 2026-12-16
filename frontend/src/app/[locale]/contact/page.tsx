import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <main data-bg="#ffffff" className="bg-white text-neutral-900">
            <section className="">
                <div className="container">
                    <h1 className="mb-8 text-4xl font-semibold tracking-tight">Contact</h1>
                    <ContactForm />
                </div>
            </section>
        </main>
    );
}
