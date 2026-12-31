import Image from 'next/image';

export default function ProjectsSection() {
    const projects = [
        /* {
            title: "Masseria Coppa's delivery app",
            description: "The adoption of delivery management software for handling orders and deliveries has improved the company's operations by 70%.",
            period: '2023 - present',
            imageUrl: '/LogoDeliveryApp.png'
        } */
        {
            title: 'Friendship Matrix',
            description: "Connected LED matrix displays that let friends exchange touches, messages and drawings, and double as a clock and weather station. I built the whole product: ESP32-C3 firmware, a React app over Bluetooth, MQTT messaging and a 3D-printed case.",
            period: '2026',
            imageUrl: '/LogoFriendshipMatrix.svg',
            tryItOutUrl: 'https://github.com/tommaso-caputi/friendship-matrix',
            linkLabel: 'GitHub'
        },
        {
            title: 'Occhiavi',
            description: "A battery-powered keychain with two animated eyes on a tiny OLED: tap it and its expression changes. Built around an ESP32-C3 with a touch sensor and deep sleep.",
            period: '2026',
            imageUrl: '/LogoOcchiavi.svg',
            tryItOutUrl: 'https://github.com/tommaso-caputi/occhiavi',
            linkLabel: 'GitHub'
        },
        {
            title: 'Traiettoria',
            description: "A computer vision tool that draws the trajectory of a volleyball set in real time. A phone streams its camera to a Python server, which tracks the ball and shows its trail in the browser.",
            period: '2026',
            imageUrl: '/LogoTraiettoria.svg'
        },
        {
            title: 'Echo',
            description: "An interactive generative music experiment that composes itself every time you open it. Drag samples and clocks onto a canvas and their position shapes the sound. Built with React, Tone.js and Konva.",
            period: '2026',
            imageUrl: '/LogoEcho.svg'
        },
        {
            title: 'Karis',
            description: "Karis is a digital platform for Caritas organizations, designed to streamline warehouse management, beneficiary tracking, and resource coordination between parishes. Built with Next.js, React, and PostgreSQL.",
            period: '2025 - present',
            imageUrl: '/LogoKaris.png',
            tryItOutUrl: 'https://github.com/tommaso-caputi/karis'
        },
        {
            title: 'Dear Diary',
            description: "DearDiary is a user-friendly journaling app designed to support self-reflection and personal growth.",
            period: '2024',
            imageUrl: '/LogoDearDiary.png',
            tryItOutUrl: 'https://github.com/tommaso-caputi/Dear-Diary/releases'
        },
        {
            title: 'Crypto Keeper',
            description: 'Crypto Keeper is a useful application for the exchange of cryptocurrencies using the nfc technology.',
            period: '2022 - 2023',
            imageUrl: '/LogoCryptoKeeper.png',
            tryItOutUrl: 'https://github.com/tommaso-caputi/CryptoKeeper',
            linkLabel: 'GitHub'
        }
    ];

    return (
        <div className="grid gap-y-9">
            <p className="font-medium text-lg">Featured projects</p>
            {projects.map((proj, index) => (
                <Project
                    key={index}
                    title={proj.title}
                    description={proj.description}
                    period={proj.period}
                    imageUrl={proj.imageUrl}
                    tryItOutUrl={proj.tryItOutUrl}
                    linkLabel={proj.linkLabel}
                />
            ))}
        </div>
    );
}

function Project({ title, description, period, imageUrl, tryItOutUrl, linkLabel = 'Try it out' }: any) {
    return (
        <div>
            <p className="text-xs text-slate-300 pb-2" style={{ color: '#00000060' }}>{period}</p>
            <div className="flex">
                <div className="space-y-4 w-11/12">
                    <p style={{ fontSize: '17px' }} className='font-medium'>{title}</p>
                    <p style={{ color: '#00000099' }}>
                        {description}
                    </p>
                    {tryItOutUrl && (
                        <div className="flex flex-row">
                            <a href={tryItOutUrl} target="_blank" rel="noopener noreferrer" className="flex flex-row">
                                <p className="underline underline-offset-4 font-medium">{linkLabel}</p>&#8599;
                            </a>
                        </div>
                    )}
                </div>
                {imageUrl && (
                    <span className='flex content-center'>
                        <Image
                            src={imageUrl}
                            width={120}
                            height={120}
                            alt={`Logo of ${title}`}
                            style={{ objectFit: 'contain' }} // Maintain aspect ratio and fit within the bounds
                        />
                    </span>
                )}
            </div>
        </div>
    );
}