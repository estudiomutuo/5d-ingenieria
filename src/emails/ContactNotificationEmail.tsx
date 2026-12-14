import { Body, Button, Column, Container, Head, Heading, Html, Img, Preview, Row, Section, Text } from "@react-email/components";
import type { ContactData } from "../lib/contact-schema";
import { siteUrl } from "../lib/seo";
import EmailFooter from "./EmailFooter";
import EmailHeader from "./EmailHeader";
import { cardStyle, colors, labelStyle, valueStyle } from "./styles";

// los campos opcionales llegan como "" desde el formulario
const orDash = (value: string) => value || "—";

export default function ContactNotificationEmail({ name, email, phone, company, service, message }: ContactData) {
  const replySubject = encodeURIComponent("Respuesta a tu consulta - 5D Ingeniería");

  return (
    <Html lang="es">
      <Head />
      <Preview>Nueva consulta de {name} - 5D Ingeniería</Preview>
      <Body style={{ margin: 0, padding: "32px 16px", backgroundColor: colors.pale, fontFamily: "Arial, Helvetica, sans-serif" }}>
        <Container style={{ maxWidth: "600px", margin: "0 auto", backgroundColor: colors.white, borderRadius: "12px", overflow: "hidden" }}>
          <EmailHeader />

          <Section style={{ padding: "32px" }}>
            <Heading style={{ color: colors.night, fontSize: "25px", lineHeight: "32px", margin: "0 0 12px" }}>
              Nueva consulta recibida.
            </Heading>
            <Text style={{ color: colors.muted, fontSize: "14px", lineHeight: "22px", margin: "0 0 26px" }}>
              Un cliente completó el formulario de contacto del sitio web. A continuación, encontrás los datos de la
              consulta.
            </Text>

            <Section style={{ ...cardStyle, padding: "18px", marginBottom: "12px" }}>
              <Text style={labelStyle}>NOMBRE</Text>
              <Text style={valueStyle}>{name}</Text>
              <Text style={{ ...labelStyle, marginTop: "16px" }}>EMPRESA</Text>
              <Text style={valueStyle}>{orDash(company)}</Text>
            </Section>

            <Row>
              <Column style={{ paddingRight: "6px", width: "50%" }}>
                <Section style={cardStyle}>
                  <Text style={labelStyle}>CORREO</Text>
                  <Text style={{ ...valueStyle, fontSize: "13px", wordBreak: "break-word" }}>{email}</Text>
                </Section>
              </Column>
              <Column style={{ paddingLeft: "6px", width: "50%" }}>
                <Section style={cardStyle}>
                  <Text style={labelStyle}>TELÉFONO</Text>
                  <Text style={{ ...valueStyle, fontSize: "13px" }}>{orDash(phone)}</Text>
                </Section>
              </Column>
            </Row>

            <Section style={{ marginTop: "22px" }}>
              <Text style={labelStyle}>SERVICIO DE INTERÉS</Text>
              <Section style={{ backgroundColor: "#E8F7F5", borderRadius: "7px", padding: "12px 15px" }}>
                <Text style={{ color: colors.aquaText, fontSize: "14px", fontWeight: 600, margin: 0 }}>
                  {orDash(service)}
                </Text>
              </Section>
            </Section>

            <Section style={{ marginTop: "22px" }}>
              <Text style={labelStyle}>MENSAJE</Text>
              <Section style={{ border: `1px solid ${colors.line}`, borderRadius: "8px", padding: "16px" }}>
                <Text style={{ color: colors.ink, fontSize: "14px", lineHeight: "23px", margin: 0, whiteSpace: "pre-wrap" }}>
                  {message}
                </Text>
              </Section>
            </Section>

            <Section style={{ textAlign: "center", marginTop: "28px" }}>
              <Button
                href={`mailto:${email}?subject=${replySubject}`}
                style={{
                  backgroundColor: colors.aqua,
                  color: colors.night,
                  fontSize: "14px",
                  fontWeight: 700,
                  textDecoration: "none",
                  padding: "14px 24px",
                  borderRadius: "7px",
                }}
              >
                Responder consulta{" "}
                <Img
                  src={`${siteUrl}/images/email/paper-plane.png`}
                  alt=""
                  width="16"
                  height="16"
                  style={{ display: "inline-block", verticalAlign: "middle", marginLeft: "6px" }}
                />
              </Button>
            </Section>
          </Section>

          <EmailFooter />
        </Container>
      </Body>
    </Html>
  );
}

// datos de ejemplo para la vista previa de React Email
ContactNotificationEmail.PreviewProps = {
  name: "Juan Pérez",
  email: "juan@empresa.com",
  phone: "+54 9 11 1234-5678",
  company: "Empresa Ejemplo S.A.",
  service: "Ingeniería y proyectos",
  message: "Quisiera recibir más información sobre sus servicios de ingeniería y solicitar una cotización.",
} satisfies ContactData;
