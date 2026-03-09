'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from '@/hooks/use-toast'
import { Send, Loader2 } from 'lucide-react'

interface InquiryModalProps {
  isOpen: boolean
  onClose: () => void
  propertyTitle?: string
}

const InquiryModal = ({ isOpen, onClose, propertyTitle }: InquiryModalProps) => {
  const { t, dir } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: propertyTitle ? `${t('أنا مهتم بـ: ', 'I am interested in: ')}${propertyTitle}` : '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, receivedAt: new Date().toISOString() }),
      })
      toast({
        title: t('تم إرسال الاستفسار بنجاح', 'Inquiry sent successfully'),
        description: t(
          'سيتواصل معك فريقنا في أقرب وقت ممكن.',
          'Our team will contact you as soon as possible.',
        ),
      })
      setFormData({ name: '', email: '', phone: '', message: '' })
    } catch (error) {
      toast({
        title: t('حدث خطأ أثناء إرسال الرسالة', 'An error occurred while sending the message'),
        description: t(
          'حاول مرة أخرى أو اتصل بنا مباشرة.',
          'Please try again or contact us directly.',
        ),
      })
    }

    setIsSubmitting(false)

    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" dir={dir}>
        <DialogHeader>
          <DialogTitle
            className={`text-xl font-bold text-primary  text-${dir === 'rtl' ? 'right' : 'left'}`}
          >
            {t('استفسار عن العقار', 'Property Inquiry')}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t('الاسم الكامل', 'Full Name')}</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={t('أدخل اسمك', 'Enter your name')}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t('البريد الإلكتروني', 'Email')}</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder={t('أدخل بريدك الإلكتروني', 'Enter your email')}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">{t('رقم الهاتف', 'Phone Number')}</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder={t('أدخل رقم هاتفك', 'Enter your phone number')}
              dir={dir}
              required
              className={`text-text-${dir === 'rtl' ? 'right' : 'left'}`}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">{t('الرسالة', 'Message')}</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')}
              rows={4}
              required
            />
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin me-2" />
                {t('جاري الإرسال...', 'Sending...')}
              </>
            ) : (
              <>
                <Send className="h-4 w-4 me-2" />
                {t('إرسال الاستفسار', 'Send Inquiry')}
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default InquiryModal
