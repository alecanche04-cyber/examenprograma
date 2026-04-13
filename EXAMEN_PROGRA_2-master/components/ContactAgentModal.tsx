"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitContactRequest } from "@/lib/user";
import { supabase } from "@/lib/supabase/client";
import { CheckCircle2, Loader2 } from "lucide-react";

const contactSchema = z.object({
  full_name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface ContactAgentModalProps {
  propertyId: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ContactAgentModal({ propertyId, isOpen, onOpenChange }: ContactAgentModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [userId, setUserId] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      full_name: "",
      email: "",
      phone: "",
      message: "I am interested in this property and would like to learn more.",
    },
  });

  useEffect(() => {
    async function getUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserId(user.id);
        reset({
          full_name: user.user_metadata?.full_name || "",
          email: user.email || "",
          phone: "",
          message: "I am interested in this property and would like to learn more.",
        });
      }
    }
    if (isOpen) {
      getUser();
      setIsSuccess(false);
    }
  }, [isOpen, reset]);

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      await submitContactRequest({
        ...data,
        property_id: propertyId,
        user_id: userId,
      });
      setIsSuccess(true);
      reset();
    } catch (error) {
      console.error("Failed to submit contact request:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-none shadow-2xl rounded-3xl">
        <div className="bg-[#19322F] p-8 text-white relative">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold tracking-tight">Contact Agent</DialogTitle>
            <DialogDescription className="text-white/60 text-base">
              Send a message to our property specialist to learn more about this home.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-8 bg-white">
          {isSuccess ? (
            <div className="py-12 flex flex-col items-center text-center space-y-4">
              <div className="size-16 bg-[#EEF6F6] rounded-full flex items-center justify-center">
                <CheckCircle2 className="size-8 text-[#006655]" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-[#19322F]">Message Sent!</h3>
                <p className="text-[#19322F]/60 max-w-xs">
                  Your inquiry has been received. An agent will contact you shortly.
                </p>
              </div>
              <Button 
                onClick={() => onOpenChange(false)}
                className="mt-4 bg-[#006655] hover:bg-[#19322F] text-white px-8 rounded-xl"
              >
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name" className="text-sm font-semibold text-[#19322F]">Full Name</Label>
                  <Input
                    id="full_name"
                    {...register("full_name")}
                    placeholder="John Doe"
                    className="rounded-xl border-[#19322F]/10 focus:ring-[#006655] focus:border-[#006655]"
                  />
                  {errors.full_name && <p className="text-xs text-red-500 font-medium">{errors.full_name.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-[#19322F]">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="john@example.com"
                    className="rounded-xl border-[#19322F]/10 focus:ring-[#006655] focus:border-[#006655]"
                  />
                  {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-semibold text-[#19322F]">Phone Number (Optional)</Label>
                <Input
                  id="phone"
                  {...register("phone")}
                  placeholder="+1 (555) 000-0000"
                  className="rounded-xl border-[#19322F]/10 focus:ring-[#006655] focus:border-[#006655]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-semibold text-[#19322F]">Your Message</Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  placeholder="I'm interested in this property..."
                  rows={4}
                  className="rounded-xl border-[#19322F]/10 focus:ring-[#006655] focus:border-[#006655] resize-none"
                />
                {errors.message && <p className="text-xs text-red-500 font-medium">{errors.message.message}</p>}
              </div>

              <DialogFooter className="pt-2">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-[#006655] hover:bg-[#19322F] text-white py-6 rounded-xl font-bold transition-all shadow-lg shadow-[#006655]/20"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : "Send Message"}
                </Button>
              </DialogFooter>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
