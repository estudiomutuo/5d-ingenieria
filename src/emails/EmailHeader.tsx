import { Column, Heading, Img, Row, Section, Text } from "@react-email/components";
import { colors } from "./styles";

// shortcut: logo servido desde una miniatura de Google, que puede dejar de existir; mover a /public cuando el sitio esté publicado
const LOGO_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj6rnJHF2a4qdjLGTAT42fIpfmM__R7-U85UHFN7IjXQ&s";

export default function EmailHeader() {
  return (
    <Section style={{ backgroundColor: colors.night, padding: "28px 32px" }}>
      <Row>
        <Column style={{ width: "56px", verticalAlign: "middle" }}>
          <Img src={LOGO_URL} alt="5D Ingeniería" width="44" height="44" style={{ borderRadius: "6px" }} />
        </Column>
        <Column style={{ verticalAlign: "middle" }}>
          <Heading style={{ color: colors.white, fontSize: "21px", margin: 0, fontWeight: 700 }}>
            5D INGENIERÍA
          </Heading>
          <Text style={{ color: "#C2D0D5", fontSize: "10px", letterSpacing: "1.5px", margin: "6px 0 0" }}>
            SOLUCIONES DE INGENIERÍA
          </Text>
        </Column>
      </Row>
    </Section>
  );
}
