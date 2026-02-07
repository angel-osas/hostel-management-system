import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';

export function ContactAdmin() {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSubject('');
      setMessage('');
    }, 3000);
  };

  return (
    <div className="p-6 pt-20 md:pt-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-gray-900 mb-1">Contact Administration</h1>
        <p className="text-gray-500">Reach out to hostel staff for assistance</p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Phone className="size-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Call Us</p>
                <p className="text-sm text-gray-900">+1 (555) 123-4567</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <Mail className="size-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="text-sm text-gray-900">warden@hams.edu</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <MapPin className="size-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="text-sm text-gray-900">Sunrise Hostel</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Form */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="size-5" />
            Send a Message
          </CardTitle>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Send className="size-8 text-green-600" />
              </div>
              <p className="text-green-900 mb-1">Message Sent Successfully!</p>
              <p className="text-sm text-green-700">The warden will respond to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="What is this regarding?"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Type your message here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1 min-h-[150px]"
                  required
                />
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                <Send className="size-4 mr-2" />
                Send Message
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              <Phone className="size-4 mr-2" />
              Call Hostel Warden
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Mail className="size-4 mr-2" />
              Email Support Team
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <MessageSquare className="size-4 mr-2" />
              Request Callback
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Office Hours */}
      <div className="mt-6 bg-blue-50 rounded-xl p-4 border border-blue-200">
        <p className="text-sm text-blue-900 mb-2">Office Hours</p>
        <div className="space-y-1 text-sm text-blue-700">
          <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
          <p>Saturday: 10:00 AM - 4:00 PM</p>
          <p>Sunday: Closed</p>
          <p className="mt-2">Emergency Contact: Available 24/7</p>
        </div>
      </div>
    </div>
  );
}
