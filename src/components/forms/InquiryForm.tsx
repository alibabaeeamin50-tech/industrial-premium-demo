
import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import "./inquiry-form.css";

interface InquiryFormProps {
  compact?: boolean;
}

export default function InquiryForm({
  compact = false,
}: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    setSubmitted(true);
    form.reset();
  };

  return (
    <div className={`inquiry-form ${compact ? "inquiry-form--compact" : ""}`}>
      {submitted ? (
        <div className="inquiry-success" role="status">
          <CheckCircle2 size={40} />

          <h3>درخواست شما ثبت شد</h3>

          <p>
            این ثبت در حال حاضر نمایشی است. برای ارسال واقعی اطلاعات،
            باید فرم به سامانه پشتیبان متصل شود.
          </p>

          <button
            className="button button-outline"
            type="button"
            onClick={() => setSubmitted(false)}
          >
            ثبت درخواست جدید
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="inquiry-form__grid">
            <label>
              <span>نام و نام خانوادگی</span>
              <input
                name="fullName"
                type="text"
                placeholder="نام خود را وارد کنید"
                minLength={3}
                required
              />
            </label>

            <label>
              <span>شماره تماس</span>
              <input
                name="phone"
                type="tel"
                placeholder="مثلاً 09123456789"
                pattern="09[0-9]{9}"
                title="شماره موبایل را با ۱۱ رقم وارد کنید."
                required
              />
            </label>

            <label>
              <span>حوزه درخواست</span>
              <select name="subject" defaultValue="" required>
                <option value="" disabled>
                  انتخاب کنید
                </option>

                <option value="product">استعلام محصول</option>
                <option value="engineering">مشاوره مهندسی</option>
                <option value="installation">خدمات نصب</option>
                <option value="other">سایر موارد</option>
              </select>
            </label>

            <label>
              <span>نام مجموعه (اختیاری)</span>
              <input
                name="company"
                type="text"
                placeholder="نام مجموعه شما"
              />
            </label>
          </div>

          <label className="inquiry-form__message">
            <span>شرح درخواست</span>
            <textarea
              name="message"
              placeholder="نیاز یا پرسش خود را شرح دهید..."
              rows={4}
              minLength={10}
              required
            />
          </label>

          <div className="inquiry-form__footer">
            <p>
              اطلاعات این فرم فقط برای نمایش عملکرد نسخه دمو استفاده می‌شود.
            </p>

            <button type="submit" className="button button-primary">
              ارسال درخواست
              <Send size={17} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
