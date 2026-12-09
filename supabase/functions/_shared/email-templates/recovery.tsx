/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface RecoveryEmailProps {
  siteName: string
  confirmationUrl: string
}

export const RecoveryEmail = ({
  siteName,
  confirmationUrl,
}: RecoveryEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head>
      <style>{darkModeCss}</style>
    </Head>
    <Preview>Reset your password for {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img src="https://imigroupzim.com/__l5e/assets-v1/66bdf35a-b43f-4a49-b7eb-2d3dff86c944/imi-logo.png" alt="IMI Group" width="64" height="64" style={{ marginBottom: '20px' }} />
        <Text style={{ color: '#2455A4', fontSize: '12px', fontWeight: 'bold', margin: '0 0 20px' }}>IMI GROUP · Technology, Media &amp; Business Solutions</Text>
        <Heading style={h1}>Reset your password</Heading>
        <Text style={text}>
          We received a request to reset your password for {siteName}. Click
          the button below to choose a new password.
        </Text>
        <Button className="dm-btn" style={button} href={confirmationUrl}>
          Reset Password
        </Button>
        <Text style={footer}>
          If you didn't request a password reset, you can safely ignore this
          email. Your password will not be changed.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default RecoveryEmail

const main = { backgroundColor: '#ffffff', fontFamily: 'Sora, Arial, sans-serif' }
const container = { padding: '32px 25px', maxWidth: '560px', borderTop: '3px solid #F28C28' }
const h1 = {
  fontSize: '22px',
  fontWeight: 'bold' as const,
  color: '#202124',
  margin: '0 0 20px',
}
const text = {
  fontSize: '14px',
  color: '#535862',
  lineHeight: '1.5',
  margin: '0 0 25px',
}
const button = {
  backgroundColor: '#2455A4',
  color: '#ffffff',
  fontSize: '14px',
  border: '1px solid #2455A4',
  borderRadius: '8px',
  padding: '12px 20px',
  textDecoration: 'none',
}
const footer = { fontSize: '12px', color: '#667085', margin: '30px 0 0' }
// Rendered as a text child, which React may HTML-escape: keep this CSS free of >, &, and quotes.
const darkModeCss = `
  @media (prefers-color-scheme: dark) {
    .dm-btn { background-color: #2455A4 !important; color: #ffffff !important; }
  }
  [data-ogsc] .dm-btn { background-color: #2455A4 !important; color: #ffffff !important; }
  [data-ogsb] .dm-btn { background-color: #2455A4 !important; color: #ffffff !important; }
`
