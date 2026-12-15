import { Document, Image, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { ICVData } from "@/types/ICVData";
import { FONT_FAMILY } from "../fonts";
import {
  ContactItem,
  educationDates,
  educationTitle,
  experienceDates,
  getContacts,
  getLinks,
  getCertificates,
  getProjects
} from "../shared";

const INK = "#1a1a1a";
const MUTED = "#5f636b";

const styles = StyleSheet.create({
  page: {
    fontFamily: FONT_FAMILY,
    fontSize: 9,
    color: INK,
    lineHeight: 1.35,
    paddingVertical: 34,
    paddingHorizontal: 40
  },
  head: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  headText: { flexGrow: 1, flexShrink: 1 },
  photo: { width: 56, height: 56, borderRadius: 28, objectFit: "cover", marginLeft: 14 },
  name: { fontSize: 22, fontWeight: 700, lineHeight: 1.1 },
  position: { fontSize: 11, color: MUTED, marginTop: 2 },
  contacts: { flexDirection: "row", flexWrap: "wrap", marginTop: 6 },
  contact: { color: INK, textDecoration: "none", marginRight: 10 },
  row: { flexDirection: "row", marginTop: 10 },
  label: {
    width: 78,
    flexShrink: 0,
    fontSize: 8,
    fontWeight: 700,
    color: MUTED,
    textTransform: "uppercase"
  },
  content: { flex: 1, minWidth: 0 },
  entry: { marginBottom: 6 },
  entryHead: { flexDirection: "row", justifyContent: "space-between" },
  entryTitle: { fontWeight: 700, flex: 1, minWidth: 0 },
  entryDate: { color: MUTED, fontSize: 8.5, marginLeft: 8, flexShrink: 0 },
  certName: { fontWeight: 700, color: INK, textDecoration: "none" },
  projectName: { fontWeight: 700, color: INK, textDecoration: "none" },
  entrySub: { color: MUTED },
  text: { marginTop: 2 },
  bold: { fontWeight: 700 }
});

const Contact = ({ text, href }: ContactItem) =>
  href ? (
    <Link src={href} style={styles.contact}>
      {text}
    </Link>
  ) : (
    <Text style={styles.contact}>{text}</Text>
  );

const Section = ({
  title,
  children,
  ahead = 40
}: {
  title: string;
  children: React.ReactNode;
  ahead?: number;
}) => (
  <View style={styles.row}>
    <Text style={styles.label} minPresenceAhead={ahead}>
      {title}
    </Text>
    <View style={styles.content}>{children}</View>
  </View>
);

export const MinimalDocument = ({ cvData }: { cvData: ICVData }) => {
  const { personalInfo: p, skills, experiences, educations, languages } = cvData;
  const projects = getProjects(cvData);
  const certificates = getCertificates(cvData);
  const contactLine = [...getContacts(cvData), ...getLinks(cvData)];

  return (
    <Document title={p.name ? `${p.name} CV` : "CV"} author={p.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.head}>
          <View style={styles.headText}>
            <Text style={styles.name}>{p.name || "Your Name"}</Text>
            {p.position && <Text style={styles.position}>{p.position}</Text>}
            {contactLine.length > 0 && (
              <View style={styles.contacts}>
                {contactLine.map((c, i) => (
                  <Contact key={i} {...c} />
                ))}
              </View>
            )}
          </View>
          {cvData.showPhoto && cvData.photo && <Image src={cvData.photo} style={styles.photo} />}
        </View>

        {p.description && (
          <Section title="Summary">
            <Text>{p.description}</Text>
          </Section>
        )}

        {experiences.length > 0 && (
          <Section title="Experience" ahead={60}>
            {experiences.map(e => (
              <View key={e.id} style={styles.entry} wrap={false}>
                <View style={styles.entryHead}>
                  <Text style={styles.entryTitle}>
                    {e.position}
                    {e.company ? <Text style={styles.entrySub}>, {e.company}</Text> : ""}
                  </Text>
                  <Text style={styles.entryDate}>{experienceDates(e)}</Text>
                </View>
                {e.description && <Text style={styles.text}>{e.description}</Text>}
              </View>
            ))}
          </Section>
        )}

        {projects.length > 0 && (
          <Section title="Projects" ahead={60}>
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
          </Section>
        )}

        {educations.length > 0 && (
          <Section title="Education">
            {educations.map(e => (
              <View key={e.id} style={styles.entry} wrap={false}>
                <View style={styles.entryHead}>
                  <Text style={styles.entryTitle}>
                    {educationTitle(e)}
                    {e.school ? <Text style={styles.entrySub}>, {e.school}</Text> : ""}
                  </Text>
                  <Text style={styles.entryDate}>{educationDates(e)}</Text>
                </View>
              </View>
            ))}
          </Section>
        )}

        {certificates.length > 0 && (
          <Section title="Certificates" ahead={60}>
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
          </Section>
        )}

        {(skills.hard || skills.soft) && (
          <Section title="Skills">
            {skills.hard && (
              <Text>
                <Text style={styles.bold}>Technical: </Text>
                {skills.hard}
              </Text>
            )}
            {skills.soft && (
              <Text>
                <Text style={styles.bold}>Soft: </Text>
                {skills.soft}
              </Text>
            )}
          </Section>
        )}

        {languages.length > 0 && (
          <Section title="Languages">
            <Text>
              {languages.map((l, i) => (
                <Text key={l.id}>
                  {i > 0 ? "  ·  " : ""}
                  <Text style={styles.bold}>{l.name}</Text>
                  {l.level ? ` ${l.level}` : ""}
                </Text>
              ))}
            </Text>
          </Section>
        )}
      </Page>
    </Document>
  );
};
