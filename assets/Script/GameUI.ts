
import { GameModel } from "./GameModel";
import { LanguageManager } from "./language/LanguageManager";
import RESSpriteFrame from "./RESSpriteFrame";
import MoneyChange from "./utils/MoneyChange";
import SlotReel from "./utils/SlotReel";



const { ccclass, property } = cc._decorator;

@ccclass
export default class GameUI extends cc.Component {
    @property(cc.Node)
    private finger: cc.Node = null;
    @property(cc.Node)
    private clickLight: cc.Node = null
    @property(cc.Node)
    private bgNode: cc.Node = null
    @property(cc.Prefab)
    private moneyPre: cc.Prefab = null
    @property(cc.Node)
    private maxBg: cc.Node = null
    @property(cc.Label)
    private moneyLb: cc.Label = null
    @property(cc.Label)
    private maxMoneyLb: cc.Label = null
    @property(cc.Node)
    private maskNode: cc.Node = null
    @property(cc.Node)
    private resultNode: cc.Node = null

    private moneyChange: MoneyChange = null;
    private maxMoneyChange: MoneyChange = null;
    private amount: number = 120
    private bgmAudioFlag: boolean = true
    private canPlayMusic: boolean = false
    private gameModel: GameModel = null
    protected onLoad(): void {
        this.gameModel = new GameModel()
        this.gameModel.mGame = this
    }
    protected start(): void {
        PlayerAdSdk.init();
        this.resize()
        let that = this;
        /**屏幕旋转尺寸改变 */
        cc.view.setResizeCallback(() => {
            that.resize();
        })
        cc.find('Canvas').on('touchstart', () => {
            this.canPlayMusic = true
            this.bgmAudioFlag && cc.audioEngine.play(RESSpriteFrame.instance.bgmAudioClip, false, 1)
            this.bgmAudioFlag = false
        })
        this.resize()
    }
    private initGame() {
        let unit = `${LanguageManager.instance.getText(10001)}`
        this.moneyChange = new MoneyChange(this.moneyLb, false, this.amount)
        this.maxMoneyChange = new MoneyChange(this.maxMoneyLb, false, this.amount)
        this.moneyChange.prefix = `${unit}`
        this.maxMoneyChange.prefix = `${unit}`
        this.moneyLb.string = this.maxMoneyLb.string = `${unit}${LanguageManager.instance.formatUnit(this.amount)}`
    }
    private getRandomInt(min: number, max: number) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    private resize() {
        const canvasValue: any = cc.Canvas.instance;
        let frameSize = cc.view.getFrameSize();
        let isVerTical = cc.winSize.height > cc.winSize.width
        if (isVerTical) {//竖屏
            if (cc.winSize.width / cc.winSize.height > 0.7) {
                cc.Canvas.instance.fitHeight = true;
                cc.Canvas.instance.fitWidth = false;
            } else {
                cc.Canvas.instance.fitHeight = false;
                cc.Canvas.instance.fitWidth = true;
            }
        } else {
            cc.Canvas.instance.fitHeight = true;
            cc.Canvas.instance.fitWidth = false;
        }
        cc.director.getScene().getComponentsInChildren(cc.Widget).forEach(function (t) {
            t.updateAlignment()
        });
        this.maxBg.active = !isVerTical
    }
    private cashoutFunc() {
        console.log('跳转');
        this.canPlayMusic && cc.audioEngine.play(RESSpriteFrame.instance.clickAudioClip, false, 1)
        PlayerAdSdk.gameEnd()
        PlayerAdSdk.jumpStore()
    }
    protected onDisable(): void {

    }
}   
