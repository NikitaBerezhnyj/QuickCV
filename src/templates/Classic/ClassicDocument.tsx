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

const styles = StyleSheet.create({
  page: {
    fontFamily: FONT_FAMILY,
    fontSize: 9.5,
    color: INK,
    paddingTop: 42,
    paddingBottom: 42,
    paddingHorizontal: 46,
    lineHeight: 1.4
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: INK
  },
  photo: { width: 68, height: 68, borderRadius: 34, objectFit: "cover", marginRight: 16 },
  headerText: { flexGrow: 1, flexShrink: 1 },
  name: { fontSize: 26, fontWeight: 700, lineHeight: 1.1, letterSpacing: -0.3 },
  position: { fontSize: 12, fontWeight: 600, color: ACCENT, marginTop: 3 },
  contacts: { flexDirection: "row", flexWrap: "wrap", marginTop: 7 },
  contact: { color: MUTED, textDecoration: "none", fontSize: 9 },
  separator: { color: "#b4b8bf", marginHorizontal: 6, fontSize: 9 },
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
  entry: { marginBottom: 8 },
  entryHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline" },
  entryTitle: { fontWeight: 700, fontSize: 10.5, flexShrink: 1 },
  entryDate: { color: MUTED, fontSize: 9, marginLeft: 12 },
  entrySub: { color: MUTED, fontWeight: 600, marginTop: 1 },
  text: { marginTop: 3 },
  label: { fontWeight: 700 },
  certName: { fontWeight: 700, color: INK, textDecoration: "none" },
  projectName: { fontWeight: 700, fontSize: 10.5, color: INK },
  skillRow: { marginBottom: 2 }
});

export const ClassicDocument = ({ cvData }: { cvData: ICVData }) => {
  const { personalInfo: p, skills, experiences, educations, languages } = cvData;
  const projects = getProjects(cvData);
  const certificates = getCertificates(cvData);
  const contacts = [...getContacts(cvData), ...getLinks(cvData)];

  return (
    <Document title={p.name ? `${p.name} CV` : "CV"} author={p.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          {cvData.showPhoto && cvData.photo && <Image src={cvData.photo} style={styles.photo} />}
          <View style={styles.headerText}>
            <Text style={styles.name}>{p.name || "Your Name"}</Text>
            {p.position && <Text style={styles.position}>{p.position}</Text>}
            {contacts.length > 0 && (
              <View style={styles.contacts}>
                {contacts.map((c, i) => (
                  <View key={i} style={{ flexDirection: "row" }}>
                    {i > 0 && <Text style={styles.separator}>|</Text>}
                    {c.href ? (
                      <Link src={c.href} style={styles.contact}>
                        {c.text}
                      </Link>
                    ) : (
                      <Text style={styles.contact}>{c.text}</Text>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>
        </View>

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
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{e.position}</Text>
                  <Text style={styles.entryDate}>{experienceDates(e)}</Text>
                </View>
                {e.company && <Text style={styles.entrySub}>{e.company}</Text>}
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
                <Text>
                  {pr.href ? (
                    <Link src={pr.href} style={styles.projectName}>
                      {pr.name}
                    </Link>
                  ) : (
                    <Text style={styles.projectName}>{pr.name}</Text>
                  )}
                  {pr.description ? ` \u2013 ${pr.description}` : ""}
                </Text>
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
                <View style={styles.entryHeader}>
                  <Text style={styles.entryTitle}>{educationTitle(e)}</Text>
                  <Text style={styles.entryDate}>{educationDates(e)}</Text>
                </View>
                {e.school && <Text style={styles.entrySub}>{e.school}</Text>}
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
        {(skills.hard || skills.soft) && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} minPresenceAhead={30}>
              Skills
            </Text>
            {skills.hard && (
              <Text style={styles.skillRow}>
                <Text style={styles.label}>Technical: </Text>
                {skills.hard}
              </Text>
            )}
            {skills.soft && (
              <Text style={styles.skillRow}>
                <Text style={styles.label}>Soft skills: </Text>
                {skills.soft}
              </Text>
            )}
          </View>
        )}

        {languages.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle} minPresenceAhead={30}>
              Languages
            </Text>
            {languages.map(l => (
              <Text key={l.id} wrap={false}>
                <Text style={styles.label}>{l.name}</Text>
                {l.level ? ` - ${l.level}` : ""}
              </Text>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};
