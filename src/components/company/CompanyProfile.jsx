import { COMPANY_INFO } from "@/data/company";
import { SectionHeader } from "@/components/common/SectionHeader";

export function CompanyProfile() {
  return (
    <section className="section section-corporate" id="company-profile">
      <div className="container">
        <SectionHeader
          eyebrow="Corporate Identity &amp; Trade Operations"
          title={COMPANY_INFO.legalName}
          description="Registered corporate details, office locations, and dedicated trading desks operating our agricultural commodity trading platform."
        />

        <div className="company-layout">
          <div className="company-card">
            <div className="company-card-head">
              <div>
                <h3>Company Profile &amp; Offices</h3>
              </div>
            </div>

            <div className="company-meta-grid">
              <div className="meta-box">
                <span>Company Name</span>
                <strong>{COMPANY_INFO.legalName}</strong>
              </div>
              <div className="meta-box">
                <span>Official Email</span>
                <strong>{COMPANY_INFO.email}</strong>
              </div>
              <div className="meta-box">
                <span>Contact Mobile</span>
                <strong>{COMPANY_INFO.phone}</strong>
              </div>
              <div className="meta-box">
                <span>Core Business</span>
                <strong>Buy &amp; Sell of Agro Commodities</strong>
              </div>
              {COMPANY_INFO.gstNumber && (
                <div className="meta-box">
                  <span>Company GST Number</span>
                  <strong>{COMPANY_INFO.gstNumber}</strong>
                </div>
              )}
              {COMPANY_INFO.pan && (
                <div className="meta-box">
                  <span>Company PAN</span>
                  <strong>{COMPANY_INFO.pan}</strong>
                </div>
              )}
              <div className="meta-box full">
                <span>Registered Office Address</span>
                <strong>{COMPANY_INFO.registeredAddress}</strong>
              </div>
              <div className="meta-box full">
                <span>Branch Office Address</span>
                <strong>{COMPANY_INFO.branchAddress}</strong>
              </div>
            </div>
          </div>

          <div className="desks-stack">
            {COMPANY_INFO.tradingDesks.map((desk) => (
              <article className="desk-card" key={desk.id}>
                <div className="desk-head">
                  <h3>{desk.name}</h3>
                  <span className="desk-badge">{desk.badge}</span>
                </div>
                <div className="desk-details">
                  <div>
                    Focus: <strong>{desk.focus}</strong>
                  </div>
                  <div>
                    Coverage: <strong>{desk.coverage}</strong>
                  </div>
                  <div>
                    Assurance: <strong>{desk.settlement}</strong>
                  </div>
                  <div>
                    Mobile: <strong>{desk.mobile}</strong>
                  </div>
                  <div>
                    Email: <strong>{desk.email}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
