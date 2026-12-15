import { Document, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { ICVData } from "@/types/ICVData";
import { FONT_FAMILY } from "../fonts";
import { normalizeUrl } from "../normalizeUrl";

const styles = StyleSheet.create({
  page: { fontFamily: FONT_FAMILY, fontSize: 10, color: "#1a1a1a", padding: 40, lineHeight: 1.4 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  photo: { width: 80, height: 80, borderRadius: 40, objectFit: "cover", marginRight: 16 },
  headerText: { flexGrow: 1, flexShrink: 1 },
  name: { fontSize: 24, fontWeight: 700 },
  position: { fontSize: 13, color: "#444444", marginTop: 2 },
  contacts: { flexDirection: "row", flexWrap: "wrap", marginTop: 6 },
  contact: { color: "#1a1a1a", textDecoration: "none", marginRight: 12 },
  section: { marginTop: 12 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
    paddingBottom: 2,
    marginBottom: 6
  },
  entry: { marginBottom: 7 },
  entryHeader: { flexDirection: "row", justifyContent: "space-between" },
  entryTitle: { fontWeight: 600, fontSize: 11 },
  entryDate: { color: "#555555" },
  entrySub: { color: "#444444" },
  text: { marginTop: 2 },
  label: { fontWeight: 600 }
});

export const ClassicDocument = ({ cvData }: { cvData: ICVData }) => {
  const { personalInfo: p, skills, experiences, educations, languages, links } = cvData;
  const contacts = [
    p.email && { text: p.email, href: `mailto:${p.email}` },
    p.phone && { text: p.phone, href: `tel:${p.phone.replace(/[^\d+]/g, "")}` },
    p.location && { text: p.location },
    ...links
      .filter(l => l.url.trim())
      .map(l => ({ text: l.label || l.url, href: normalizeUrl(l.url) }))
  ].filter(Boolean) as { text: string; href?: string }[];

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
                {contacts.map((c, i) =>
                  c.href ? (
                    <Link key={i} src={c.href} style={styles.contact}>
                      {c.text}
                    </Link>
                  ) : (
                    <Text key={i} style={styles.contact}>
                      {c.text}
                    </Text>
                  )
                )}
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
                  <Text style={styles.entryDate}>
                    {[e.startMonth, e.startYear].filter(Boolean).join(" ")} -{" "}
                    {e.current ? "Present" : [e.endMonth, e.endYear].filter(Boolean).join(" ")}
                  </Text>
                </View>
                {e.company && <Text style={styles.entrySub}>{e.company}</Text>}
                {e.description && <Text style={styles.text}>{e.description}</Text>}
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
                  <Text style={styles.entryTitle}>
                    {[e.degree, e.field].filter(Boolean).join(" in ")}
                  </Text>
                  <Text style={styles.entryDate}>
                    {[e.startYear, e.endYear].filter(Boolean).join(" - ")}
                  </Text>
                </View>
                {e.school && <Text style={styles.entrySub}>{e.school}</Text>}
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
              <Text>
                <Text style={styles.label}>Technical: </Text>
                {skills.hard}
              </Text>
            )}
            {skills.soft && (
              <Text style={styles.text}>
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
