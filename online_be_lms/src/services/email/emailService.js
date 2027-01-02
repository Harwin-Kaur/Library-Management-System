import {emailTransporter} from './transport.js'
import {userActivationUrlEmailTemplate} from './emailTemplates.js'

export const userActivationUrlEmail = async(obj) => {

    const transport =  emailTransporter();
    //get the transporter

    //get the template
    const info = await transport.sendMail(
    emailTransporter.sendMail(userActivationUrlEmailTemplate(obj))
    );
    console.log(info.messageId);
    return info.messageId
}