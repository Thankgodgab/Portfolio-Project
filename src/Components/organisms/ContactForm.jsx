import * as Motion from 'motion/react-client'
import { HiOutlineArrowNarrowRight } from 'react-icons/hi'
import { siteContent } from '../../constant/websiteContent'

const inputBase =
    'w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white placeholder:text-white/30 outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10 transition-all duration-300'

function ContactForm() {
    const whatsAppHref = siteContent.contact.info.find(({ href }) => href?.startsWith('https://wa.me/'))?.href

    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        if (!whatsAppHref) {
            throw new Error('A WhatsApp click-to-chat URL is required to submit the contact form.')
        }

        const message = encodeURIComponent([
            'Hi, I would like to discuss a project.',
            `Name: ${formData.get('firstName')} ${formData.get('lastName')}`,
            `Email: ${formData.get('email')}`,
            `Phone: ${formData.get('phone') || 'Not provided'}`,
            `Subject: ${formData.get('subject')}`,
            'Message:',
            formData.get('message'),
        ].join('\n'))

        window.location.assign(`${whatsAppHref}?text=${message}`)
    }

    const fieldVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, delay: i * 0.1, ease: 'easeOut' },
        }),
    }

    return (
        <div className="w-full bg-[#1D2432]/50 backdrop-blur-sm border border-white/5 rounded-[40px] p-8 md:p-12 flex flex-col gap-8">
            <Motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-white/70 text-[16px] md:text-[18px] leading-relaxed"
            >
                Fill out the form below to connect with me. I&apos;ll get back to you soon to
                discuss your project or answer any questions.
            </Motion.p>

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                    {/* Row 1: First Name + Last Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Motion.input
                            custom={0}
                            variants={fieldVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            required
                            className={inputBase}
                        />
                        <Motion.input
                            custom={1}
                            variants={fieldVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            required
                            className={inputBase}
                        />
                    </div>

                    {/* Row 2: Email + Phone */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Motion.input
                            custom={2}
                            variants={fieldVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            required
                            className={inputBase}
                        />
                        <Motion.input
                            custom={3}
                            variants={fieldVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            type="tel"
                            name="phone"
                            placeholder="Phone Number"
                            className={inputBase}
                        />
                    </div>

                    {/* Row 3: Subject (full width)
                    <Motion.input
                        custom={4}
                        variants={fieldVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                        className={inputBase}
                    /> */}

                    {/* Row 4: Message */}
                    <Motion.textarea
                        custom={5}
                        variants={fieldVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        placeholder="Tell me about your project..."
                        name="message"
                        rows="5"
                        required
                        className={`${inputBase} resize-none`}
                    />

                    {/* Submit */}
                    <Motion.div
                        custom={6}
                        variants={fieldVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <Motion.button
                            type="submit"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="group flex items-center gap-3 w-fit bg-gradient-to-r from-accent-secondary to-accent px-10 py-4 rounded-full text-primary font-bold text-[16px] md:text-[18px] shadow-lg shadow-accent/20 hover:shadow-accent/40 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            Send via WhatsApp
                            <Motion.span
                                className="inline-flex"
                                initial={{ x: 0 }}
                                whileHover={{ x: 5 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <HiOutlineArrowNarrowRight size={22} />
                            </Motion.span>
                        </Motion.button>
                    </Motion.div>
            </form>
        </div>
    )
}

export default ContactForm
