'use client'
import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from '@/hooks/use-toast'
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from 'lucide-react'

const ContactPage = () => {
  const { t, dir } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    try {
      await fetch('/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData, receivedAt: new Date().toISOString() }),
      })
      toast({
        title: t('تم إرسال رسالتك بنجاح', 'Your message has been sent successfully'),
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
  }

  return (
    <div className="min-h-screen pt-20" dir={dir}>
      {/* Header */}
      <section className="bg-navy py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold gold-underline inline-block text-white">
            {t('تواصل معنا', 'Contact Us')}
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mt-6">
            {t(
              'نحن هنا لمساعدتك. تواصل معنا وسيقوم فريقنا بالرد عليك في أقرب وقت.',
              'We are here to help. Contact us and our team will get back to you as soon as possible.',
            )}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-secondary p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6 text-foreground">
                {t('أرسل لنا رسالة', 'Send Us a Message')}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('الاسم الكامل', 'Full Name')}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">{t('البريد الإلكتروني', 'Email Address')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t('أدخل بريدك الإلكتروني', 'Enter your email address')}
                    required
                    className="bg-white"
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
                    required
                    className={`bg-white text-text-${dir === 'rtl' ? 'right' : 'left'}`}
                    dir={dir}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{t('الرسالة', 'Message')}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')}
                    rows={5}
                    required
                    className="bg-white"
                  />
                </div>

                <div className="w-full flex justify-center">
                  <Button type="submit" className="w-1/2" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {t('جاري الإرسال...', 'Sending...')}
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        {t('إرسال الرسالة', 'Send Message')}
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-6 text-foreground">
                  {t('معلومات الاتصال', 'Contact Information')}
                </h2>
                <div className="space-y-6">
                  <a href="tel:+962770424744" className="flex items-start gap-4 group">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {t('الهاتف', 'Phone')}
                      </h3>
                      <p className="text-muted-foreground" dir="ltr">
                        +962 7 7042 4744
                      </p>
                    </div>
                  </a>

                  <a href="mailto:info@rabwet-amman.com" className="flex items-start gap-4 group">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {t('البريد الإلكتروني', 'Email')}
                      </h3>
                      <p className="text-muted-foreground">info@rabwet-amman.com</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {t('العنوان', 'Address')}
                      </h3>
                      <p className="text-muted-foreground">
                        {t(
                          'عمان، الرابية - شارع عبدالله بن رواحه، عمارة ١٩',
                          'Amman, Rabieh - Abdullah Bin Rawaha St., Building 19',
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-foreground">
                        {t('ساعات العمل', 'Working Hours')}
                      </h3>
                      <p className="text-muted-foreground">
                        {t(
                          'السبت - الخميس: 9 صباحاً - 6 مساءً',
                          'Saturday - Thursday: 9 AM - 6 PM',
                        )}
                      </p>
                      <p className="text-muted-foreground">{t('الجمعة: مغلق', 'Friday: Closed')}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-secondary rounded-lg overflow-hidden">
                <div className="aspect-[4/3] flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      {t('الرابية، عمّان - الأردن', 'Rabieh, Amman - Jordan')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
