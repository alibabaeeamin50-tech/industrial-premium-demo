
import {
  
  ClipboardList,
  Mail,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";

import PageHero from "../components/common/PageHero";
import InquiryForm from "../components/forms/InquiryForm";

import "../styles/pages.css";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT"
        title="ارتباط و درخواست مشاوره"
        description="برای مطرح کردن نیاز فنی، استعلام محصول یا دریافت اطلاعات بیشتر، درخواست خود را ارسال کنید."
      />

      <section className="contact-section section-space">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="section-eyebrow">
              LET'S DISCUSS YOUR PROJECT
            </span>

            <h2>
              جزئیات پروژه،
              <br />
              نقطه شروع گفت‌وگو است.
            </h2>

            <p>
              برای بررسی بهتر درخواست، اطلاعاتی مانند نوع تجهیز،
              شرایط دمایی، نوع فرایند و نیاز موردنظر خود را
              در فرم درج کنید.
            </p>

            <div className="contact-info-list">
              <div>
                <span>
                  <ClipboardList size={20} />
                </span>

                <div>
                  <strong>استعلام و مشخصات فنی</strong>
                  <small>
                    شرح محصول یا شرایط پروژه را بنویسید.
                  </small>
                </div>
              </div>

              <div>
                <span>
                  <MessageSquareText size={20} />
                </span>

                <div>
                  <strong>درخواست مشاوره</strong>
                  <small>
                    موضوع مشاوره موردنیاز خود را مشخص کنید.
                  </small>
                </div>
              </div>

              <div>
                <span>
                  <ShieldCheck size={20} />
                </span>

                <div>
                  <strong>اطلاعات نسخه دمو</strong>
                  <small>
                    اطلاعات تماس و نشانی واقعی هنوز وارد نشده است.
                  </small>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-form-panel__heading">
              <div>
                <span className="section-eyebrow">INQUIRY FORM</span>
                <h3>فرم درخواست</h3>
              </div>

              <Mail size={24} />
            </div>

            <InquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
