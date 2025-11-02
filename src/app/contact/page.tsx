import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        description="We'd love to hear from you. Reach out with questions, collaboration ideas, or just to say hello."
      />
      <div className="container py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold font-headline text-primary mb-6">Get in Touch</h2>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <Input placeholder="Your Name" />
                <Input type="email" placeholder="Your Email" />
              </div>
              <Input placeholder="Subject" />
              <Textarea placeholder="Your Message" rows={6} />
              <Button type="submit" size="lg">Send Message</Button>
            </form>
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-bold font-headline text-primary mb-6">Our Information</h2>
            <div className="flex items-start space-x-4">
              <div className="bg-accent text-accent-foreground rounded-full p-3">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Address</h3>
                <p className="text-muted-foreground">123 Data Drive, Tech City, 12345</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
               <div className="bg-accent text-accent-foreground rounded-full p-3">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Email</h3>
                <p className="text-muted-foreground">contact@dataflowarch.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-accent text-accent-foreground rounded-full p-3">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">Phone</h3>
                <p className="text-muted-foreground">(123) 456-7890</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
