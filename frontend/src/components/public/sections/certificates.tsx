import SectionHeading from "@/components/shared/section-heading";
import { apiRequest } from "@/lib/api";

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issue_date: string | null;
  credential_url: string | null;
  image_url: string | null;
  description: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

function formatIssueDate(date: string | null) {
  if (!date) return "Date to be updated";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function Certificates() {
  let certificates: Certificate[] = [];
  let hasError = false;

  try {
    certificates = await apiRequest<Certificate[]>("/certificates/");
  } catch {
    hasError = true;
  }

  return (
    <section id="certificates" className="section-padding public-section public-certificates">
      <div className="container">
        <SectionHeading
          label="04 / CERTIFICATES"
          title="Learning and achievements."
          description="Recognition and milestones from my continuous learning journey."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate) => (
            <article key={certificate.id} className="portfolio-card public-certificate-card overflow-hidden">
              {certificate.image_url ? (
                <a href={certificate.image_url} target="_blank" rel="noopener noreferrer" className="public-certificate-image">
                  <img src={certificate.image_url} alt={`${certificate.title} certificate`} loading="lazy" />
                </a>
              ) : (
                <div className="public-certificate-placeholder">
                  <span>✳</span>
                  <small>CERTIFICATE</small>
                </div>
              )}

              <div className="p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {formatIssueDate(certificate.issue_date)}
                </p>

                <h3 className="mt-3 text-lg font-bold leading-relaxed">
                  {certificate.title}
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {certificate.issuer}
                </p>

                {certificate.description && (
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {certificate.description}
                  </p>
                )}

                {certificate.credential_url && (
                  <a href={certificate.credential_url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-primary transition-opacity hover:opacity-70">
                    View Credential ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {hasError && (
          <p className="mt-8 text-sm text-muted-foreground">
            Certificates are temporarily unavailable. Please try again later.
          </p>
        )}

        {!hasError && certificates.length === 0 && (
          <p className="mt-8 text-sm text-muted-foreground">
            Certificates will be added soon.
          </p>
        )}
      </div>
    </section>
  );
}
