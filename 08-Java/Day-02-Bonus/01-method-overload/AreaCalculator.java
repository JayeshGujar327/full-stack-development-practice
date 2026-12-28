public class AreaCalculator {
    static int area(int side){return Math.multiplyExact(side,side);}
    static int area(int width,int height){return Math.multiplyExact(width,height);}
    public static void main(String[] args){
        if(area(4)!=16||area(4,6)!=24)throw new AssertionError("area");
        System.out.println(area(4)); System.out.println(area(4,6));
    }
}
