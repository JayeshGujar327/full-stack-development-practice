public class NotificationDemo {
    public static void main(String[] args){Notification[] channels={new EmailNotification(),new SmsNotification()};for(Notification channel:channels)System.out.println(channel.send("Hello"));}
}
class Notification { String send(String message){return message;} }
class EmailNotification extends Notification { @Override String send(String message){return "Email: "+message;} }
class SmsNotification extends Notification { @Override String send(String message){return "SMS: "+message;} }
