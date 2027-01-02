export const userActivationUrlEmailTemplate = ({email, name, url}) => {
    return {
        from: `'Local Library' <${process.env.SMTP_EMAIL}>`,
        to: 'Recipient <recipient@example.com>',
        subject: 'Action Required - Activate your new account',
        text: `hello ${name} follow the link to activate your account. ${url}`, //plain text body
        html: ` 
        <p>Hellow ${name}</p>
        
        

<br />
<br />
<br />

<p>Your account has been created. Click the button below to activate your account</p>

<br />
<br />
<a href =${url}>
<button style='background: green; color: white; padding: 2rem'>Activate Now</button>

<br />
<br />

Regards, //html body

<br />`
    };
};