import React, { useState } from 'react';
import { Button } from './components';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './components';

function App() {
    const [darkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle('dark');
    };

    return (
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-dark-surface' : 'bg-secondary'}`}>
            {/* Header */}
            <header className="p-6 border-b border-border-light dark:border-dark-border">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-text-primary dark:text-dark-text">
                        Minimal-UI
                    </h1>
                    <Button variant="outline" onClick={toggleDarkMode}>
                        {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
                    </Button>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto p-6 space-y-12">

                {/* Button Section */}
                <section>
                    <h2 className="text-xl font-semibold text-text-primary dark:text-dark-text mb-6">
                        Button Component
                    </h2>

                    <div className="space-y-6">
                        {/* Outline Buttons */}
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
                                Outline Variant
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                                Click and hold to see the active state (fills with primary color)
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button variant="outline">Default</Button>
                                <Button variant="outline">Click Me</Button>
                                <Button variant="outline" disabled>Disabled</Button>
                            </div>
                        </div>

                        {/* Solid Buttons */}
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wide">
                                Solid Variant
                            </h3>
                            <div className="flex flex-wrap gap-4">
                                <Button variant="solid">Primary Action</Button>
                                <Button variant="solid">Submit</Button>
                                <Button variant="solid" disabled>Disabled</Button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Card Section */}
                <section>
                    <h2 className="text-xl font-semibold text-text-primary dark:text-dark-text mb-6">
                        Card Component
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                        Hover over the cards to see the shadow effect
                    </p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Simple Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Simple Card</CardTitle>
                                <CardDescription>A basic card with bordered styling</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-text-primary dark:text-dark-text">
                                    This card has a 1px border by default and a smooth shadow appears on hover.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Card with Footer */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Card with Actions</CardTitle>
                                <CardDescription>Includes a footer with buttons</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-text-primary dark:text-dark-text">
                                    Cards can include headers, content sections, and footers for actions.
                                </p>
                            </CardContent>
                            <CardFooter>
                                <div className="flex gap-2">
                                    <Button variant="solid">Save</Button>
                                    <Button variant="outline">Cancel</Button>
                                </div>
                            </CardFooter>
                        </Card>

                        {/* Feature Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>🎨 Design System</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2 text-text-primary dark:text-dark-text">
                                    <li>✓ Primary: #007BFF</li>
                                    <li>✓ Secondary: #F8F9FA</li>
                                    <li>✓ Dark Surface: #121212</li>
                                    <li>✓ Dark Border: #333333</li>
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Interactive Card */}
                        <Card>
                            <CardHeader>
                                <CardTitle>⚡ Interactive</CardTitle>
                                <CardDescription>Try the buttons below</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-col gap-3">
                                    <Button variant="outline" className="w-full">
                                        Outline Button (click & hold)
                                    </Button>
                                    <Button variant="solid" className="w-full">
                                        Solid Button
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="p-6 text-center text-sm text-gray-500 dark:text-gray-400 border-t border-border-light dark:border-dark-border">
                Minimal-UI Component Library • Button & Card Components
            </footer>
        </div>
    );
}

export default App;
