

export default function FAQ() {
    const faqData = [
        { q: "Is registration completely free?", a: "Yes! Registration is 100% free with no hidden charges. You can sign up and apply for physics tutor jobs without paying anything up front." },
        { q: "How to apply for physics teacher positions on Study Nation?", a: "Simply visit our application link, create your detailed profile, and submit your application form. The entire process takes just 5 to 10 minutes to complete." },
        { q: "Do I need school experience for online physics teaching jobs abroad?", a: "While international school experience helps for IB or AP physics positions, it's not mandatory. Many successful online physics teachers start with local experience and grow internationally." },
        { q: "What's the physics teacher hiring process for online positions?", a: "Our streamlined process includes: AI-powered application screening → Interview with Study Nation Team→ Live teaching demo → Quality assessment → Final class assignment." },
        { q: "Can I work part-time as an online physics teacher?", a: "Absolutely! You have complete flexibility to choose your working hours. Take as few as 2 hours or as many as 8 hours daily - it's your choice." },
        { q: "How do I find part-time physics tutoring opportunities?", a: "Most part-time physics teachers prefer evening slots (4 PM - 9 PM) working 2-4 hours daily. Study Nation offers both full-time career opportunities and flexible part-time arrangements." },
        { q: "What qualifications do online physics teaching jobs need?", a: "You need a minimum B.Sc., M.Sc., B.Tech, or M.Tech degree in Physics or related subjects like Electronics, Mechanical Engineering. We prefer candidates with minimum 3-5 years of teaching experience." },
        { q: "What salary can I expect from online physics teacher jobs?", a: "Physics teachers typically earn ₹20,000 to ₹80,000 per month, depending on: Number of subjects you teach, Class levels (Class 6-12, JEE, NEET preparation), Weekly teaching hours, Student feedback ratings" },
        { q: "How do I begin teaching physics online from home?", a: "Getting started is simple: Fill out our free registration form, Complete your teaching profile, Book your demo class slot, start earning within 7 days" },
        { q: "What equipment do I need for online physics teaching?", a: "Basic requirements include: Laptop or desktop with good internet connection, Webcam and microphone (built-in works fine), Writing tablet or digital pen, Quiet room for conducting classes" },
        { q: "Are there growth opportunities in online physics teaching?", a: "Definitely! Successful teachers can become: Senior faculty members, Curriculum developers, Subject matter experts, Team leaders managing other teachers" }
    ];
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-4">
                {faqData.map((item, index) => (
                    <div key={index} className="border-b py-2">
                        <h3 className="font-semibold">{item.q}</h3>
                        <p className="text-gray-600">{item.a}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}