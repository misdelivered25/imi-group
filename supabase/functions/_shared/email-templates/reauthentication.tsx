/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface ReauthenticationEmailProps {
  token: string
}

export const ReauthenticationEmail = ({ token }: ReauthenticationEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your verification code</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img src="https://imigroupzim.com/__l5e/assets-v1/66bdf35a-b43f-4a49-b7eb-2d3dff86c944/imi-logo.png" alt="IMI Group" width="64" height="64" style={{ marginBottom: '20px' }} />
        <Text style={{ color: '#2455A4', fontSize: '12px', fontWeight: 'bold', margin: '0 0 20px' }}>IMI GROUP · Technology, Media &amp; Business Solutions</Text>
        <Heading style={h1}>Confirm reauthentication</Heading>
        <Text style={text}>Use the code below to confirm your identity:</Text>
        <Text style={codeStyle}>{token}</Text>
        <Text style={footer}>
          This code will expire shortly. If you didn't request this, you can
          safely ignore this email.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default ReauthenticationEmail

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
const codeStyle = {
  fontFamily: 'Courier, monospace',
  fontSize: '22px',
  fontWeight: 'bold' as const,
  color: '#202124',
  margin: '0 0 30px',
}
const footer = { fontSize: '12px', color: '#667085', margin: '30px 0 0' }
