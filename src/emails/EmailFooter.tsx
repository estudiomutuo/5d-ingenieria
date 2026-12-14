import { Column, Heading, Hr, Row, Section, Text } from "@react-email/components";
import { colors } from "./styles";

export default function EmailFooter() {
  return (
    <Section style={{ borderTop: `3px solid ${colors.aqua}`, backgroundColor: colors.night, padding: "28px 32px" }}>
      <Heading style={{ color: colors.white, fontSize: "16px", lineHeight: "23px", margin: "0 0 12px" }}>
        Conectamos proyectos con soluciones.
      </Heading>
      <Text style={{ color: "#C2D0D5", fontSize: "12px", lineHeight: "19px", margin: 0 }}>
        Esta notificación fue generada automáticamente a partir de una consulta recibida mediante el formulario de
        contacto del sitio web.
      </Text>
      <Hr style={{ borderColor: "#29434E", margin: "22px 0 14px" }} />
      <Row>
        <Column>
          <Text style={{ color: colors.aqua, fontSize: "11px", fontWeight: 600, margin: 0 }}>© 5D Ingeniería</Text>
        </Column>
        <Column align="right">
          <Text style={{ color: "#AFC2C9", fontSize: "11px", margin: 0 }}>Notificación automática</Text>
        </Column>
      </Row>
    </Section>
  );
}
