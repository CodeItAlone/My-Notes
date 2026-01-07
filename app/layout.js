import "./globals.css";

export const metadata = {
    title: "My Notes - Note Taking App",
    description: "A modern, full-stack note-taking application built with Next.js and MongoDB",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="antialiased">{children}</body>
        </html>
    );
}
