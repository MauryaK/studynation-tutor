import Image from "next/image";

export default function YearsExpComponent() {
    const data = [
        {
            id: 1,
            star: ['star.png', 'star.png', 'star.png', 'star.png', 'star.png'],
            text: 'Continues 4 years tution',
            name: 'Sonia, India'
        },
        {
            id: 2,
            star: ['star.png', 'star.png', 'star.png', 'star.png', 'star.png'],
            text: 'Great plateform for student',
            name: 'Mr. Naveen, Dubai'
        },
        {
            id: 3,
            star: ['star.png', 'star.png', 'star.png', 'star.png', 'star.png'],
            text: 'Excellent teaching',
            name: 'Sunny, USA'
        },
        {
            id: 4,
            star: ['star.png', 'star.png', 'star.png', 'star.png', 'star.png'],
            text: 'Excellent teaching A',
            name: 'Jack, London'
        },
    ]
    return (
        <div className="sevYearEx">
            <div className="container">
                <div className="text-center mb-10">
                    <h2 className=" flex flex-row items-center justify-center">The trust of <Image src="/assets/images/7.png" alt="" width={87} height={87} /> years in parents worldwide</h2>
                </div>
                <div className="flex">
                    {
                        data.map((item) => (
                            <div className="col" key={item.text}>
                                <div className="card">
                                    <div className="img">{item.star.map((star, i) => (
                                        <Image key={`star_${item.text}_${i}`} src={`/assets/images/${star}`} alt={item.text} width={32} height={32} />
                                    ))}</div>
                                    <div className="title">{item.text}</div>
                                    <div className="name">{item.name}</div>
                                </div>
                            </div>
                        ))
                    }

                </div>
                <div className="img_"><Image src="/assets/images/7fg.png" alt="" width={1511} height={250} /></div>
            </div>
        </div>
    )
}