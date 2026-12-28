package practice;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.annotation.*;
public class QualifierDemo {
    interface Channel {String name();}
    record Sender(Channel channel) {String selected(){return channel.name();}}
    @Configuration static class Config {
        @Bean Channel email(){return ()->"Email";}
        @Bean Channel sms(){return ()->"SMS";}
        @Bean Sender sender(@Qualifier("email") Channel chosen){return new Sender(chosen);}
    }
    public static void main(String[] args){try(var ctx=new AnnotationConfigApplicationContext(Config.class)){System.out.println(ctx.getBean(Sender.class).selected()+" selected");}}
}
