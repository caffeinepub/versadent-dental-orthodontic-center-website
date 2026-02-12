import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CLINIC_INFO } from '@/lib/clinicInfo';

interface PrivacyPolicyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function PrivacyPolicyDialog({ open, onOpenChange }: PrivacyPolicyDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Privacy Policy</DialogTitle>
          <DialogDescription>Last updated: {new Date().toLocaleDateString()}</DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-4 text-sm text-muted-foreground">
            <section>
              <h3 className="font-semibold text-foreground mb-2">1. Information We Collect</h3>
              <p>
                When you book an appointment through our website, we collect personal information including your name,
                phone number, email address, and treatment preferences. This information is used solely for the purpose
                of scheduling and managing your dental appointments.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">2. How We Use Your Information</h3>
              <p>
                Your information is used to: schedule and confirm appointments, communicate with you about your dental
                care, send appointment reminders, and improve our services. We do not sell or share your personal
                information with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">3. Data Security</h3>
              <p>
                We implement appropriate security measures to protect your personal information. Your data is stored
                securely and access is restricted to authorized personnel only.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">4. Your Rights</h3>
              <p>
                You have the right to access, correct, or delete your personal information. To exercise these rights or
                for any privacy-related questions, please contact us at {CLINIC_INFO.phoneFormatted}.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">5. Cookies</h3>
              <p>
                Our website may use cookies to enhance your browsing experience. You can control cookie settings through
                your browser preferences.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-foreground mb-2">6. Contact Us</h3>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
                <br />
                {CLINIC_INFO.fullName}
                <br />
                {CLINIC_INFO.address.full}
                <br />
                Phone: {CLINIC_INFO.phoneFormatted}
              </p>
            </section>
          </div>
        </ScrollArea>
        <DialogClose asChild>
          <Button variant="outline" className="mt-4">
            Close
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
