"use client";
import { Github, Linkedin, Mail, Send, Rss, MailCheck, MapPin } from "lucide-react";

import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "./ui/button";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

export default function ContactMe() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [subject, setSubject] = useState("");


    const sendEmail = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Tell the server we are sending JSON
                },
                body: JSON.stringify({ name, email, subject, message }), // Convert our state object to a JSON string
            });
            const result = await response.json();

            if (result.success) {
                toast.success("Email sent successfully!");
            } else {
                toast.error("Failed to send email.");
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false)
        }
    }
    return (
        <section id="contact" className="py-28 px-6 bg-muted/30">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="col-span-1 space-y-3">
                        <h2 className="text-4xl font-bold mb-2">Contact Me</h2>
                        <p className="text-lg text-muted-foreground mb-10">
                            I’m always open to new opportunities and collaborations. Feel free to reach out if you’d like to discuss a project, a potential role, or just want to connect.
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full shrink-0">
                                <MailCheck className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="font-medium">bhattacharyaindresh@gmail.com</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full shrink-0">
                                <MapPin className="w-5 h-5 text-blue-600" />
                            </div>
                            <p className="font-medium">Bengaluru, Karnataka</p>
                        </div>

                        <div className="flex gap-8  m-2 p-10 justify-center">
                            <a href="https://www.linkedin.com/in/indresh-bhattacharya/" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="w-6 h-6" />
                            </a>
                            <a href="https://github.com/neelindresh/" className="text-muted-foreground hover:text-primary">
                                <Github className="w-6 h-6" />
                            </a>
                            <a href="https://medium.com/@indreshbhattacharyya" className="text-muted-foreground hover:text-primary">
                                <Rss className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                    <div className="col-span-2">
                        <Card className="mx-auto w-full max-w-lg">
                            <CardHeader>
                                <CardTitle>Contact Me</CardTitle>
                                <CardDescription>
                                    Send a Quick Message for any oppurtunity (Lets discuss it over a cup of coffee)
                                </CardDescription>
                            </CardHeader>
                            <form onSubmit={sendEmail}>
                                <CardContent>
                                    <div className="flex flex-col gap-6">
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">Name</Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                placeholder="John Doe"
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="email">Email</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="m@example.com"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(
                                                    e.target.value
                                                )}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="subject">Subject</Label>
                                            <Input
                                                id="subject"
                                                type="subject"
                                                placeholder="Opportunity with ..."
                                                required
                                                value={subject}
                                                onChange={(e) => setSubject(
                                                    e.target.value
                                                )}
                                            />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="message">Message</Label>
                                            <Textarea id="message" placeholder="Type your message here." value={message} onChange={(e) => setMessage(e.target.value)} />
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter className="flex-col gap-2 mt-2">
                                    <Button size="sm" className="w-full bg-blue-700" type="submit" disabled={loading}>
                                        <Send className="w-4 h-4 mr-2" />
                                        {loading ? "Sending..." : "Send Message"}
                                    </Button>

                                </CardFooter>
                            </form>
                        </Card>
                    </div>

                </div>

            </div>
        </section>
    );
}