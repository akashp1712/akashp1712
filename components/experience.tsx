import { BsChevronRight } from "react-icons/bs";
import { experiencesData } from "@/lib/data";
import { CareerHighlight, MarketingCloudOutcomes } from "./career-highlight";

type Role = (typeof experiencesData)[number];

function titleParts(role: Role) {
  const separator = role.title.lastIndexOf(", ");
  return { position: role.title.slice(0, separator), company: role.title.slice(separator + 2) };
}

// Group only the presentation. Preserve the role-level career record and dates
// in experiencesData for the site, about.md and profile.json.
const companies = new Map<string, Role[]>();
for (const role of experiencesData) {
  const { company } = titleParts(role);
  const roles = companies.get(company);
  if (roles) roles.push(role);
  else companies.set(company, [role]);
}

function companyDates(roles: Role[]) {
  if (roles.length === 1) return roles[0].date;
  const latest = roles[0].date.split(" - ")[1];
  const earliest = roles[roles.length - 1].date.split(" - ")[0];
  return earliest + " - " + latest;
}

function companySubtitle(company: string, roles: Role[]) {
  if (company === "Salesforce") return "AI Software Engineer · Previously Senior Software Engineer";
  if (company === "McAfee") return "Software Engineer · Backend & Mobile";
  return titleParts(roles[0]).position;
}

function RoleDetail({ role, grouped }: { role: Role; grouped: boolean }) {
  return (
    <div className="profile-career-role" data-career-role={role.title}>
      {grouped && (
        <div className="profile-career-role-heading">
          <h3>{titleParts(role).position}</h3>
          <span>{role.date}</span>
        </div>
      )}
      <p><CareerHighlight text={role.description} /></p>
      {role.title === "Senior Software Engineer - Marketing Cloud, Salesforce" && <MarketingCloudOutcomes />}
      <ul>{role.achievements.map(item => <li key={item}><CareerHighlight text={item} /></li>)}</ul>
      <p className="profile-career-stack">{role.technologies.join(" · ")}</p>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="home-col notebook-cards profile-experience" aria-labelledby="experience-heading">
      <h2 id="experience-heading">Work experience</h2>
      {Array.from(companies, ([company, roles]) => (
        <details className="profile-company" key={company} data-employer={company} open={company === "Salesforce"}>
          <summary>
            <span aria-hidden="true" className="profile-employer" style={{ color: roles[0].brandColor }}>{roles[0].logo}</span>
            <span className="profile-role">
              <strong>{company}<BsChevronRight className="role-chevron" aria-hidden /></strong>
              <small>{companySubtitle(company, roles)}</small>
            </span>
            <span className="profile-date">{companyDates(roles)}</span>
          </summary>
          <div className={"profile-role-detail" + (roles.length > 1 ? " profile-grouped-roles" : "")}>
            {roles.map(role => <RoleDetail role={role} grouped={roles.length > 1} key={role.title} />)}
          </div>
        </details>
      ))}
      <a className="profile-career-record" href="/about.md">Full career record <span aria-hidden="true">↗</span></a>
    </section>
  );
}
