/** The email address with a Send button that opens a new email to it. */
export default function CopyEmail({ email }: { email: string }) {
  return (
    <p className="mail">
      <a className="email ul" href={`mailto:${email}`}>
        {email}
      </a>
      <a className="copy send" href={`mailto:${email}`} aria-label={`Send an email to ${email}`}>
        Send <span aria-hidden="true">&#8599;</span>
      </a>
    </p>
  );
}
