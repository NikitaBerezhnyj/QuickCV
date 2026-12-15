import { Document, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { ICVData } from "@/types/ICVData";
import { FONT_FAMILY } from "../fonts";
import {
  educationDates,
  educationTitle,
  experienceDates,
  getContacts,
  getLinks,
  getCertificates,
  getProjects
} from "../shared";

const INK = "#16181d";
const MUTED = "#4b5059";
const ACCENT = "#1f3f8f";
const SIDEBAR_BG = "#f1f3f6";

const styles = StyleSheet.create({
  page: { fontFamily: FONT_FAMILY, fontSize: 9.5, color: INK, lineHeight: 1.4 },
  sidebarBg: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: 186,
    backgroundColor: SIDEBAR_BG
  },
  body: { flexDirection: "row", flexGrow: 1 },
  sidebar: {
    width: 186,
    flexShrink: 0,
    flexGrow: 0,
    paddingTop: 42,
    paddingBottom: 42,
    paddingHorizontal: 22
  },
  main: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    minWidth: 0,
    paddingTop: 42,
    paddingBottom: 42,
    paddingHorizontal: 30
  },
  photo: { width: 90, height: 90, borderRadius: 45, objectFit: "cover", marginBottom: 16 },
  name: { fontSize: 25, fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.3 },
  position: { fontSize: 12, fontWeight: 600, color: ACCENT, marginTop: 4 },
  section: { marginTop: 14 },
  sectionTitle: {
    fontSize: 9,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1.4,
    color: ACCENT,
    borderBottomWidth: 0.5,
    borderBottomColor: "#b4b8bf",
    paddingBottom: 3,
    marginBottom: 7
  },
  sideItem: { color: INK, textDecoration: "none", fontSize: 9, marginBottom: 3 },
  entry: { marginBottom: 8 },
  entryTitle: { fontWeight: 700, fontSize: 10.5 },
  certName: { fontWeight: 700, color: INK, textDecoration: "none" },
  projectName: { fontWeight: 700, fontSize: 10.5, color: INK, textDecoration: "none" },
  entrySub: { color: MUTED, fontWeight: 600, marginTop: 1 },
  entryDate: { color: MUTED, fontSize: 9, marginTop: 1 },
  text: { marginTop: 3 },
  label: { fontWeight: 700 },
  skillGroup: { marginBottom: 6 }
});

const SideSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle} minPresenceAhead={30}>
      {title}
    </Text>
    {children}
  </View>
);

const SideItem = ({ text, href }: { text: string; href?: string }) =>
  href ? (
    <Link src={href} style={styles.sideItem}>
      {text}
    </Link>
  ) : (
    <Text style={styles.sideItem}>{text}</Text>
  );

export const ModernDocument = ({ cvData }: { cvData: ICVData }) => {
  const { personalInfo: p, skills, experiences, educations, languages } = cvData;
  const contacts = getContacts(cvData);
  const links = getLinks(cvData);
  const projects = getProjects(cvData);
  const certificates = getCertificates(cvData);

  return (
    <Document title={p.name ? `${p.name} CV` : "CV"} author={p.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.sidebarBg} fixed />
        <View style={styles.body}>
          <View style={styles.sidebar}>
            {cvData.showPhoto && cvData.photo && <Image src={cvData.photo} style={styles.photo} />}

            {contacts.length > 0 && (
              <SideSection title="Contact">
                {contacts.map((c, i) => (
                  <SideItem key={i} {...c} />
                ))}
              </SideSection>
            )}

            {links.length > 0 && (
              <SideSection title="Links">
                {links.map((l, i) => (
                  <SideItem key={i} {...l} />
                ))}
              </SideSection>
            )}

            {(skills.hard || skills.soft) && (
              <SideSection title="Skills">
                {skills.hard && (
                  <View style={styles.skillGroup}>
                    <Text style={styles.label}>Technical</Text>
                    <Text>{skills.hard}</Text>
                  </View>
                )}
                {skills.soft && (
                  <View style={styles.skillGroup}>
                    <Text style={styles.label}>Soft skills</Text>
                    <Text>{skills.soft}</Text>
                  </View>
                )}
              </SideSection>
            )}

            {languages.length > 0 && (
              <SideSection title="Languages">
                {languages.map(l => (
                  <Text key={l.id} wrap={false}>
                    <Text style={styles.label}>{l.name}</Text>
                    {l.level ? ` - ${l.level}` : ""}
                  </Text>
                ))}
              </SideSection>
            )}
          </View>

          <View style={styles.main}>
            <Text style={styles.name}>{p.name || "Your Name"}</Text>
            {p.position && <Text style={styles.position}>{p.position}</Text>}

            {p.description && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle} minPresenceAhead={30}>
                  Summary
                </Text>
                <Text>{p.description}</Text>
              </View>
            )}

            {experiences.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle} minPresenceAhead={60}>
                  Experience
                </Text>
                {experiences.map(e => (
                  <View key={e.id} style={styles.entry} wrap={false}>
                    <Text style={styles.entryTitle}>{e.position}</Text>
                    {e.company && <Text style={styles.entrySub}>{e.company}</Text>}
                    <Text style={styles.entryDate}>{experienceDates(e)}</Text>
                    {e.description && <Text style={styles.text}>{e.description}</Text>}
                  </View>
                ))}
              </View>
            )}

            {projects.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle} minPresenceAhead={60}>
                  Projects
                </Text>
                {projects.map(pr => (
                  <View key={pr.id} style={styles.entry} wrap={false}>
                    {pr.href ? (
                      <Link src={pr.href} style={styles.projectName}>
                        {pr.name}
                      </Link>
                    ) : (
                      <Text style={styles.projectName}>{pr.name}</Text>
                    )}
                    {pr.description && <Text style={styles.text}>{pr.description}</Text>}
                  </View>
                ))}
              </View>
            )}

            {educations.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle} minPresenceAhead={60}>
                  Education
                </Text>
                {educations.map(e => (
                  <View key={e.id} style={styles.entry} wrap={false}>
                    <Text style={styles.entryTitle}>{educationTitle(e)}</Text>
                    {e.school && <Text style={styles.entrySub}>{e.school}</Text>}
                    <Text style={styles.entryDate}>{educationDates(e)}</Text>
                  </View>
                ))}
              </View>
            )}

            {certificates.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle} minPresenceAhead={60}>
                  Certificates
                </Text>
                {certificates.map(c => (
                  <View key={c.id} style={styles.entry} wrap={false}>
                    <Text>
                      {c.href ? (
                        <Link src={c.href} style={styles.certName}>
                          {c.name}
                        </Link>
                      ) : (
                        <Text style={styles.certName}>{c.name}</Text>
                      )}
                      {c.meta ? <Text style={styles.entrySub}>, {c.meta}</Text> : ""}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
};
